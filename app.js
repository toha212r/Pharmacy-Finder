// DOM Elements
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const exactMatchCheckbox = document.getElementById('exact-match');
const inStockCheckbox = document.getElementById('in-stock');
const searchResults = document.getElementById('search-results');
const themeToggle = document.querySelector('.theme-toggle');
const contactForm = document.getElementById('contact-form');


// Initialize Yandex Map
let yandexMap;
function initYandexMap() {
    if (window.ymaps) {
        ymaps.ready(function () {
            yandexMap = new ymaps.Map('yandex-map', {
                center: [42.8746, 74.5698],
                zoom: 13,
                controls: ['zoomControl', 'fullscreenControl']
            });
            // Используем только встроенный searchControl для отображения аптек
            const searchControl = new ymaps.control.SearchControl({
                options: {
                    provider: 'yandex#search',
                    noPlacemark: false,
                    placeholderContent: 'Поиск аптек',
                    boundedBy: [[39.19, 69.27], [43.26, 80.28]], // Примерные границы Кыргызстана
                    results: 100
                }
            });
            yandexMap.controls.add(searchControl);
            // Автоматически ищем аптеки по Кыргызстану (visual layer)
            searchControl.search('аптека, Кыргызстан');
            // После инициализации карты загружаем аптечные точки из OSM и отрисовываем маркеры
            fetchOSMPharmacies().then(() => {
                addPharmacyMarkers();
            }).catch(err => {
                console.warn('OSM fetch failed, rendering local mock pharmacies only', err);
                addPharmacyMarkers();
            });
        });
    }
}

// Build flat list of all medicine names from categories
const allMedicines = Object.values(medicineCategories).flatMap(c => c.medicines);

function getRandomMedicines(min = 4, max = 8) {
    const count = Math.floor(Math.random() * (max - min + 1)) + min;
    const pool = [...allMedicines];
    const picked = [];
    while (picked.length < count && pool.length) {
        const idx = Math.floor(Math.random() * pool.length);
        picked.push(pool.splice(idx, 1)[0]);
    }
    return picked;
}

// Fetch pharmacies from Overpass API (OpenStreetMap) for Bishkek bbox and append to local `pharmacies` array
async function fetchOSMPharmacies() {
    try {
        const bbox = '42.79,74.45,42.93,74.66';
        const query = `[out:json][timeout:25];(node["amenity"="pharmacy"](${bbox});way["amenity"="pharmacy"](${bbox});relation["amenity"="pharmacy"](${bbox}););out center;`;
        const url = 'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query);
        const res = await fetch(url);
        if (!res.ok) throw new Error('Overpass API error ' + res.status);
        const data = await res.json();
        if (!data.elements || !data.elements.length) return;

        const newItems = [];
        data.elements.forEach(el => {
            let lat = el.lat;
            let lng = el.lon;
            if (!lat && el.center) {
                lat = el.center.lat;
                lng = el.center.lon;
            }
            if (!lat || !lng) return; // skip if no coords

            const tags = el.tags || {};
            const name = tags.name || tags['name:ru'] || tags['operator'] || 'Аптека';
            let address = '';
            if (tags['addr:street']) address += tags['addr:street'];
            if (tags['addr:housenumber']) address += (address ? ' ' : '') + tags['addr:housenumber'];
            if (!address && tags['addr:place']) address = tags['addr:place'];
            if (!address && tags['addr:city']) address = (tags['addr:city'] + (address ? ', ' + address : ''));
            if (!address && tags.operator) address = tags.operator;
            if (!address && tags['addr:full']) address = tags['addr:full'];

            // Extract phone (various possible tags)
            const phone = tags.phone || tags['contact:phone'] || tags['contact:tel'] || tags['telephone'] || tags['phone:mobile'] || tags['contact:phone:mobile'] || null;

            const item = {
                name: name,
                address: address || 'г. Бишкек',
                lat: parseFloat(lat),
                lng: parseFloat(lng),
                phone: phone || null,
                medicines: getRandomMedicines()
            };
            newItems.push(item);
        });

        // Append unique ones by coordinate (simple dedupe)
        const existsKey = new Set(pharmacies.map(p => `${p.lat.toFixed(6)},${p.lng.toFixed(6)}`));
        newItems.forEach(n => {
            const key = `${n.lat.toFixed(6)},${n.lng.toFixed(6)}`;
            if (!existsKey.has(key)) {
                        pharmacies.push(n);
                existsKey.add(key);
            }
        });
        console.log(`Imported ${newItems.length} pharmacies from OSM, total now: ${pharmacies.length}`);
    } catch (err) {
        console.error('Failed to fetch OSM pharmacies', err);
        throw err;
    }
}

// Theme Management
const loadTheme = () => {
    const theme = localStorage.getItem('theme') || 'light';
    document.body.className = `${theme}-theme`;
    themeToggle.textContent = theme === 'light' ? '🌞' : '🌙';
};

const toggleTheme = () => {
    const currentTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    loadTheme();
};

// Navigation Management
const handleNavigation = () => {
    const hash = window.location.hash || '#search';
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelector(`${hash}-section`).classList.add('active');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === hash);
    });
};

// Categories Management
let selectedCategories = new Set();
const categoriesGrid = document.getElementById('categories-grid');

const initializeCategories = () => {
    const categoriesHTML = Object.entries(medicineCategories)
        .map(([category, data]) => `
            <button class="category-chip" data-category="${data.id}">
                ${category}
            </button>
        `).join('');
    categoriesGrid.innerHTML = categoriesHTML;

    // Add event listeners to category chips
    document.querySelectorAll('.category-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const category = chip.dataset.category;
            if (selectedCategories.has(category)) {
                selectedCategories.delete(category);
                chip.classList.remove('active');
            } else {
                selectedCategories.add(category);
                chip.classList.add('active');
            }
            // Update medicines list UI for selected categories
            renderCategoryMedicines();
            // If a search query exists, run search as well to update results
            if (searchInput.value) searchMedicines();
        });
    });
};

// Render medicines for selected categories and wire clicks
const categoryMedsContainer = document.getElementById('category-meds');
const categoryMedsGrid = document.getElementById('category-meds-grid');

function renderCategoryMedicines() {
    if (!categoryMedsContainer || !categoryMedsGrid) return;
    if (selectedCategories.size === 0) {
        categoryMedsGrid.innerHTML = '';
        categoryMedsContainer.style.display = 'none';
        return;
    }
    categoryMedsContainer.style.display = 'block';
    // Build grouped medicines by category
    const groups = [];
    for (const [categoryName, data] of Object.entries(medicineCategories)) {
        if (selectedCategories.has(data.id)) {
            groups.push({
                categoryName,
                medicines: data.medicines
            });
        }
    }
    // Render medicines grouped with small category label
    const html = groups.map(g => {
        const meds = g.medicines.map(m => `<button class="med-chip" data-med="${m}">${m}</button>`).join('');
        return `<div class="w-100 mb-2"><div class="fw-bold mb-1">${g.categoryName}</div><div class="meds-grid">${meds}</div></div>`;
    }).join('');
    categoryMedsGrid.innerHTML = html;

    // Wire med chip clicks
    document.querySelectorAll('.med-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            const med = btn.dataset.med;
            // set search input and run search
            searchInput.value = med;
            // highlight selection briefly
            document.querySelectorAll('.med-chip').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            // show details for this medicine
            showMedicineDetail(med);
            searchMedicines();
            // scroll to results
            setTimeout(() => {
                searchResults.scrollIntoView({ behavior: 'smooth' });
            }, 200);
        });
    });
}

// Medicine detail rendering
const medDetailEl = document.getElementById('med-detail');
const medDetailImg = document.getElementById('med-detail-img');
const medDetailName = document.getElementById('med-detail-name');
const medDetailCategory = document.getElementById('med-detail-category');
const medDetailDesc = document.getElementById('med-detail-desc');
const medDetailAge = document.getElementById('med-detail-age');
const medDetailDosage = document.getElementById('med-detail-dosage');

function showMedicineDetail(medName) {
    if (!medDetailEl) return;
    const info = (typeof medicineDetails !== 'undefined' && medicineDetails[medName]) ? medicineDetails[medName] : null;
    medDetailImg.src = info ? info.image : 'assets/med-placeholder.svg';
    medDetailName.textContent = medName;
    medDetailCategory.textContent = info ? info.category : '';
    medDetailDesc.textContent = info ? info.description : 'Информация недоступна.';
    medDetailAge.textContent = info ? (info.age_restriction || '-') : '-';
    medDetailDosage.textContent = info ? (info.instructions || '-') : '-';
    medDetailEl.style.display = 'block';
}

// Helper function to get category name by medicine
const getMedicineCategory = (medicineName) => {
    for (const [category, data] of Object.entries(medicineCategories)) {
        if (data.medicines.includes(medicineName)) {
            return category;
        }
    }
    return null;
};

// Search Functionality
const searchMedicines = () => {
    const query = searchInput.value.toLowerCase().trim();
    const exactMatch = exactMatchCheckbox.checked;
    const inStockOnly = inStockCheckbox.checked;
    
    if (!query && selectedCategories.size === 0) {
        searchResults.innerHTML = '<div class="col-12"><div class="alert alert-warning">Введите название препарата или выберите категорию</div></div>';
        return;
    }

    const results = new Set();
    
    pharmacies.forEach(pharmacy => {
        pharmacy.medicines.forEach(medicine => {
            const medicineLower = medicine.toLowerCase();
            const medicineCategory = Object.entries(medicineCategories)
                .find(([_, data]) => data.medicines.includes(medicine));
            
            // Check if medicine matches search criteria
            const matchesSearch = !query || (exactMatch ? medicineLower === query : medicineLower.includes(query));
            const matchesCategory = selectedCategories.size === 0 || 
                                  (medicineCategory && selectedCategories.has(medicineCategories[medicineCategory[0]].id));

            if (matchesSearch && matchesCategory) {
                results.add({
                    medicine,
                    category: medicineCategory ? medicineCategory[0] : null,
                    pharmacy: pharmacy.name,
                    address: pharmacy.address,
                    phone: pharmacy.phone || null,
                    inStock: true
                });
            }
        });
    });

    if (results.size === 0) {
        searchResults.innerHTML = '<div class="col-12"><div class="alert alert-info">Нет результатов</div></div>';
        return;
    }

    const resultsHTML = Array.from(results)
        .filter(result => !inStockOnly || result.inStock)
            .map(result => `
            <div class="col-md-6 col-lg-4">
                <div class="card medicine-card shadow-sm h-100">
                    <div class="card-body">
                        <h5 class="card-title d-flex align-items-center gap-2"><img src="${(typeof medicineDetails !== 'undefined' && medicineDetails[result.medicine]) ? medicineDetails[result.medicine].image : 'assets/med-placeholder.svg'}" alt="${result.medicine}" class="med-thumb"/>${result.medicine}</h5>
                        ${result.category ? 
                            `<div class="medicine-category">${result.category}</div>` : 
                            ''}
                        <p class="card-text">
                            <strong>Аптека:</strong> ${result.pharmacy}<br>
                            <strong>Адрес:</strong> ${result.address}<br>
                            <strong>Тел:</strong> ${result.phone ? `<a href="tel:${result.phone}">${result.phone}</a>` : 'Не указано'}
                        </p>
                    </div>
                    <div class="card-footer">
                        <span class="status-available">✅ В наличии</span>
                    </div>
                </div>
            </div>
        `).join('');

    searchResults.innerHTML = resultsHTML;
};

// Map Markers and Pharmacy Cards
let yandexMarkers = [];
const addPharmacyMarkers = () => {
    const pharmacyCards = document.getElementById('pharmacy-cards');
    pharmacyCards.innerHTML = '';
    yandexMarkers = [];
    if (window.ymaps && yandexMap) {
        yandexMap.geoObjects.removeAll();
    }
    pharmacies.forEach((pharmacy, idx) => {
        // Add marker to Yandex Map
        let marker;
        if (window.ymaps && yandexMap) {
            const phoneHtml = pharmacy.phone ? `<br><strong>Тел:</strong> <a href="tel:${pharmacy.phone}">${pharmacy.phone}</a>` : '<br><strong>Тел:</strong> Не указано';
            marker = new ymaps.Placemark([pharmacy.lat, pharmacy.lng], {
                balloonContent: `<strong>${pharmacy.name}</strong><br>${pharmacy.address}${phoneHtml}<br><small>Доступные препараты:</small><br><small>${pharmacy.medicines.join(', ')}</small>`
            }, {
                preset: 'islands#bluePharmacyIcon'
            });
            yandexMap.geoObjects.add(marker);
            yandexMarkers.push(marker);
        }
        // Create pharmacy card
        const card = document.createElement('div');
        card.className = 'col-md-6 col-lg-4';
        card.innerHTML = `
            <div class="card pharmacy-card h-100">
                <div class="card-body">
                    <div class="pharmacy-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16">
                            <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/>
                        </svg>
                    </div>
                    <h5 class="card-title mb-3">${pharmacy.name}</h5>
                    <p class="card-text mb-2">
                        <strong>Адрес:</strong><br>
                        ${pharmacy.address}
                    </p>
                    <p class="card-text mb-2">
                        <strong>Тел:</strong> ${pharmacy.phone ? `<a href="tel:${pharmacy.phone}">${pharmacy.phone}</a>` : 'Не указано'}
                    </p>
                    <div class="medicines-list">
                        <strong>Препараты:</strong><br>
                        ${pharmacy.medicines.map(med => {
                            const img = (typeof medicineDetails !== 'undefined' && medicineDetails[med]) ? medicineDetails[med].image : 'assets/med-placeholder.svg';
                            return `<span class="d-inline-flex align-items-center me-1 mb-1"><img src="${img}" alt="${med}" class="med-thumb me-1" style="width:28px;height:18px;"/> <span class="badge bg-light text-dark">${med}</span></span>`;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
        // Add hover effect to connect card with marker
        if (marker) {
            card.addEventListener('mouseenter', () => {
                marker.balloon.open();
            });
            card.addEventListener('mouseleave', () => {
                marker.balloon.close();
            });
        }
        pharmacyCards.appendChild(card);
    });
};

// Contact Form
const handleContactForm = (e) => {
    e.preventDefault();
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // In a real app, this would send data to a server
    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
    e.target.reset();
};

// Event Listeners
window.addEventListener('hashchange', handleNavigation);

window.addEventListener('load', () => {
    loadTheme();
    handleNavigation();
    initYandexMap();
    initializeCategories();
});

themeToggle.addEventListener('click', toggleTheme);
searchButton.addEventListener('click', searchMedicines);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchMedicines();
});
contactForm.addEventListener('submit', handleContactForm);

// Initialize tooltips
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
});