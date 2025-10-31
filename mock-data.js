const medicineCategories = {
    "Обезболивающие": {
        id: "painkillers",
        medicines: [
            "Аспирин", "Нимесил", "Парацетамол", "Ибупрофен", "Анальгин",
            "Нурофен", "Кетанов", "Диклофенак", "Мелоксикам", "Найз",
            "Кеторол", "Спазмалгон", "Темпалгин", "Пенталгин", "Солпадеин"
        ]
    },
    "Антибиотики": {
        id: "antibiotics",
        medicines: [
            "Амоксициллин", "Азитромицин", "Цефтриаксон", "Левофлоксацин", "Ципрофлоксацин",
            "Кларитромицин", "Цефазолин", "Амоксиклав", "Цефотаксим", "Доксициклин",
            "Эритромицин", "Тетрациклин", "Цефуроксим", "Метронидазол", "Пенициллин"
        ]
    },
    "Противовирусные": {
        id: "antiviral",
        medicines: [
            "Терафлю", "Колдрекс", "Фервекс", "Арбидол", "Ремантадин",
            "Тамифлю", "Ингавирин", "Кагоцел", "Амиксин", "Циклоферон",
            "Гриппферон", "Оциллококцинум", "Анаферон", "Изопринозин", "Рибавирин"
        ]
    },
    "Противоаллергические": {
        id: "antiallergic",
        medicines: [
            "Супрастин", "Лоратадин", "Цетрин", "Зодак", "Кларитин",
            "Фенистил", "Эриус", "Тавегил", "Диазолин", "Зиртек",
            "Кестин", "Аллегра", "Телфаст", "Эдем", "Дезал"
        ]
    },
    "Желудочно-кишечные": {
        id: "digestive",
        medicines: [
            "Но-шпа", "Мезим", "Панкреатин", "Омепразол", "Фестал",
            "Смекта", "Линекс", "Энтеросгель", "Креон", "Эспумизан",
            "Мотилиум", "Церукал", "Гастал", "Ренни", "Маалокс"
        ]
    },
    "Сердечно-сосудистые": {
        id: "cardiovascular",
        medicines: [
            "Валидол", "Корвалол", "Нитроглицерин", "Валериана", "Пустырник",
            "Конкор", "Эналаприл", "Амлодипин", "Лозартан", "Бисопролол",
            "Варфарин", "Кардиомагнил", "Верапамил", "Каптоприл", "Атенолол"
        ]
    },
    "Противопростудные": {
        id: "coldremedies",
        medicines: [
            "Стрепсилс", "Граммидин", "Називин", "Отривин", "Тизин",
            "Снуп", "Ксилометазолин", "Аквамарис", "Пиносол", "Риностоп",
            "Ингалипт", "Гексорал", "Тантум Верде", "Доктор Мом", "Септолете"
        ]
    }
};

const pharmacies = [
    {
        name: "Аптека Неман",
        address: "ул. Чуй 120",
        lat: 42.8746,
        lng: 74.5698,
        medicines: ["Аспирин", "Нимесил", "Парацетамол", "Ибупрофен"]
    },
    {
        name: "Аптека 24/7",
        address: "ул. Киевская 77",
        lat: 42.8712,
        lng: 74.5922,
        medicines: ["Супрастин", "Валидол", "Корвалол", "Мезим"]
    },
    {
        name: "Фармация+",
        address: "ул. Московская 154",
        lat: 42.8799,
        lng: 74.5845,
        medicines: ["Амоксициллин", "Азитромицин", "Цефтриаксон"]
    },
    {
        name: "Айболит",
        address: "ул. Ахунбаева 22",
        lat: 42.8654,
        lng: 74.5799,
        medicines: ["Терафлю", "Колдрекс", "Фервекс", "Стрепсилс"]
    },
    {
        name: "Доктор+",
        address: "ул. Токтогула 175",
        lat: 42.8734,
        lng: 74.6012,
        medicines: ["Нурофен", "Кетанов", "Диклофенак"]
    },
    {
        name: "Вита",
        address: "пр. Манаса 47",
        lat: 42.8822,
        lng: 74.5912,
        medicines: ["Валериана", "Пустырник", "Корвалол"]
    },
    {
        name: "Аптека №1",
        address: "ул. Боконбаева 88",
        lat: 42.8688,
        lng: 74.5855,
        medicines: ["Називин", "Отривин", "Тизин", "Снуп"]
    },
    {
        name: "Здоровье",
        address: "ул. Панфилова 205",
        lat: 42.8767,
        lng: 74.5933,
        medicines: ["Мезим", "Фестал", "Панкреатин"]
    },
    {
        name: "Семейная аптека",
        address: "ул. Жибек Жолу 334",
        lat: 42.8801,
        lng: 74.5744,
        medicines: ["Лоратадин", "Цетрин", "Зодак"]
    },
    {
        name: "МедСервис",
        address: "ул. Исанова 92",
        lat: 42.8722,
        lng: 74.5877,
        medicines: ["Омепразол", "Но-шпа", "Анальгин"]
    },
    {
        name: "Аптека Плюс",
        address: "ул. Логвиненко 156",
        lat: 42.8756,
        lng: 74.5966,
        medicines: ["Граммидин", "Стрепсилс", "Терафлю"]
    },
    {
        name: "Столичная аптека",
        address: "пр. Чуй 245",
        lat: 42.8789,
        lng: 74.5833,
        medicines: ["Ибупрофен", "Нурофен", "Найз"]
    },
    {
        name: "Социальная аптека",
        address: "ул. Тыныстанова 123",
        lat: 42.8677,
        lng: 74.5922,
        medicines: ["Цефтриаксон", "Левофлоксацин", "Ципрофлоксацин"]
    },
    {
        name: "Фарм Маркет",
        address: "ул. Киевская 190",
        lat: 42.8733,
        lng: 74.5788,
        medicines: ["Кларитин", "Супрастин", "Лоратадин"]
    },
    {
        name: "Аптека от склада",
        address: "ул. Абдрахманова 145",
        lat: 42.8811,
        lng: 74.5899,
        medicines: ["Валидол", "Нитроглицерин", "Корвалол"]
    },
    {
        name: "Народная аптека",
        address: "ул. Токтогула 77",
        lat: 42.8744,
        lng: 74.6044,
        medicines: ["Мелоксикам", "Диклофенак", "Кетанов"]
    },
    {
        name: "Фарм Сити",
        address: "пр. Эркиндик 64",
        lat: 42.8767,
        lng: 74.5844,
        medicines: ["Колдрекс", "Фервекс", "Граммидин"]
    },
    {
        name: "Аптека 36.6",
        address: "ул. Московская 218",
        lat: 42.8822,
        lng: 74.5766,
        medicines: ["Ксилометазолин", "Називин", "Отривин"]
    },
    {
        name: "ЭкономАптека",
        address: "ул. Ахунбаева 187",
        lat: 42.8655,
        lng: 74.5955,
        medicines: ["Амоксициллин", "Азитромицин", "Ципрофлоксацин"]
    },
    {
        name: "Аптека Максимум",
        address: "ул. Чуй 88",
        lat: 42.8777,
        lng: 74.5833,
        medicines: ["Парацетамол", "Анальгин", "Аспирин"]
    }
];

// Medicine details (generated from categories). Images are placeholders.
const medicineDetails = {};
for (const [categoryName, data] of Object.entries(medicineCategories)) {
    const meds = data.medicines || [];
    meds.forEach(medName => {
        medicineDetails[medName] = {
            name: medName,
            category: categoryName,
            image: 'assets/med-placeholder.svg',
            // Conservative informational fields; NOT medical advice
            age_restriction: 'Детям — только по назначению врача',
            instructions: 'Используйте согласно инструкции и по назначению врача. При сомнениях обратитесь к специалисту.',
            description: `${categoryName}: справочная информация. Информация предоставляется только в справочных целях и не заменяет консультацию врача.`
        };
    });
}

// Add more informative, conservative descriptions for common medicines
const detailedNotes = {
    'Аспирин': {
        age_restriction: 'Не рекомендован детям с вирусными инфекциями; применять у взрослых по показаниям',
        instructions: 'Применяется при болях и лихорадке по показаниям. Не использовать при активных кровотечениях и язвенной болезни. Перед применением проконсультируйтесь с врачом.'
    },
    'Парацетамол': {
        age_restriction: 'Применяется у взрослых; детские формы — только по назначению педиатра',
        instructions: 'Для снижения температуры и при боли. Следовать инструкции по применению; при хронических заболеваниях — консультироваться с врачом.'
    },
    'Ибупрофен': {
        age_restriction: 'Детям — по возрастным формам и рекомендациям педиатра',
        instructions: 'НПВС: принимать после еды, осторожно при заболеваниях ЖКТ и почек. Применять по необходимости и по инструкции.'
    },
    'Анальгин': {
        age_restriction: 'Осторожно у детей и лиц с нарушениями кроветворения',
        instructions: 'Применять короткими курсами по показаниям; возможны побочные эффекты. Консультируйтесь со специалистом.'
    },
    'Нимесил': {
        age_restriction: 'Только по назначению врача для взрослых',
        instructions: 'Применяется для снятия воспаления и боли; соблюдать инструкцию и противопоказания.'
    },
    'Амоксициллин': {
        age_restriction: 'Антибиотик — использовать только по назначению врача',
        instructions: 'Применяется при бактериальных инфекциях по рецепту; важно пройти полный курс лечения и не использовать без назначения.'
    },
    'Азитромицин': {
        age_restriction: 'Антибиотик — назначается врачом',
        instructions: 'Применяется при определённых бактериальных инфекциях. Не использовать при вирусных заболеваниях без назначения.'
    },
    'Омепразол': {
        age_restriction: 'Обычно для взрослых; детям — по назначению специалиста',
        instructions: 'При гастроэзофагеальной рефлюксной болезни и других показаниях. Следовать инструкции и рекомендациям врача.'
    },
    'Но-шпа': {
        age_restriction: 'Детям — в педиатрических дозах и по назначению',
        instructions: 'Спазмолитик: применять по необходимости согласно инструкции. При хронических заболеваниях — проконсультируйтесь с врачом.'
    },
    'Лоратадин': {
        age_restriction: 'Подходит для взрослых и детей старше рекомендованного возраста на упаковке; уточнять у врача',
        instructions: 'Антигистаминный препарат для симптомов аллергии; применять согласно инструкции.'
    }
};

for (const [name, note] of Object.entries(detailedNotes)) {
    if (medicineDetails[name]) {
        medicineDetails[name].age_restriction = note.age_restriction;
        medicineDetails[name].instructions = note.instructions;
        // Slightly expand description
        medicineDetails[name].description = (medicineDetails[name].description || '') + ' ' + note.instructions;
    }
}

// --- Embedded OSM elements (first batch) ---
// These are a trimmed set of pharmacy points extracted from OpenStreetMap (Overpass) for Bishkek.
// They are embedded so the app can show real addresses/coords offline. Each entry has minimal tags.
const osmElements = [
    { lat: 42.8358064, lng: 74.6231912, tags: { name: 'Аптека №103', operator: 'Неман' } },
    { lat: 42.8804242, lng: 74.6120651, tags: { name: 'Аптека №1' } },
    { lat: 42.8452769, lng: 74.6087816, tags: { name: 'Феникс', 'addr:street': 'Байтик Баатыра улица', 'addr:housenumber': '34', 'addr:city': 'Бишкек' } },
    { lat: 42.8760731, lng: 74.6203399, tags: { name: 'Фармамир', 'addr:street': 'Гоголя улица', 'addr:housenumber': '127' } },
    { lat: 42.8371228, lng: 74.6078217, tags: { name: 'Умут' } },
    { lat: 42.8258575, lng: 74.6238859, tags: { name: 'Городская аптека', 'addr:place': '6 микрорайон', 'addr:housenumber': '1' } },
    { lat: 42.8397246, lng: 74.6228373, tags: { name: 'Айболит' } },
    { lat: 42.8783772, lng: 74.5238766, tags: { } },
    { lat: 42.8775944, lng: 74.6225679, tags: { } },
    { lat: 42.8480671, lng: 74.6234527, tags: { } },
    { lat: 42.8360575, lng: 74.6225262, tags: { name: 'Мир' } },
    { lat: 42.8703221, lng: 74.5829144, tags: { 'addr:street': 'Московская улица' } },
    { lat: 42.8728189, lng: 74.5842470, tags: { name: 'Неман' } },
    { lat: 42.8763068, lng: 74.5846060, tags: { 'addr:street': 'Чуй проспект' } },
    { lat: 42.8295645, lng: 74.6077391, tags: { name: 'Бимед-фарм' } },
    { lat: 42.8415098, lng: 74.5677288, tags: { } },
    { lat: 42.8422827, lng: 74.5681111, tags: { name: '"Джал-23"' } },
    { lat: 42.8419552, lng: 74.5672781, tags: { name: 'Неман' } },
    { lat: 42.8434782, lng: 74.5834460, tags: { } },
    { lat: 42.8426651, lng: 74.5708332, tags: { } },
    { lat: 42.8351821, lng: 74.5684964, tags: { } },
    { lat: 42.8437991, lng: 74.5812221, tags: { } },
    { lat: 42.8480219, lng: 74.5665260, tags: { } },
    { lat: 42.8372408, lng: 74.5655840, tags: { name: '№ 506' } },
    { lat: 42.8420865, lng: 74.5644284, tags: { } },
    { lat: 42.8834094, lng: 74.5971070, tags: { } },
    { lat: 42.8833858, lng: 74.5967690, tags: { } },
    { lat: 42.9077681, lng: 74.6127932, tags: { } },
    { lat: 42.8859888, lng: 74.6120019, tags: { name: 'Аптека №56' } },
    { lat: 42.8193421, lng: 74.6289269, tags: { name: 'ОсОО Медичин', 'addr:place': '11 микрорайон' } },
    { lat: 42.8977754, lng: 74.6114681, tags: { name: 'Атлант' } },
    { lat: 42.8507435, lng: 74.5678576, tags: { name: 'аптека' } },
    { lat: 42.8142445, lng: 74.6305781, tags: { name: 'Неман' } },
    { lat: 42.8570640, lng: 74.6105142, tags: { operator: 'Фармамир' } },
    { lat: 42.8554884, lng: 74.6193675, tags: { } },
    { lat: 42.8434693, lng: 74.5827762, tags: { } },
    { lat: 42.8437289, lng: 74.5852572, tags: { } },
    { lat: 42.8437269, lng: 74.5853404, tags: { } },
    { lat: 42.8570830, lng: 74.5999574, tags: { 'addr:street': 'Максима Горького улица' } },
    { lat: 42.8836571, lng: 74.5920235, tags: { name: 'аптека № 76' } }
];

// Append embedded OSM elements to the existing `pharmacies` array (avoid duplicates by coordinate)
(function appendEmbeddedOSM() {
    const existsKey = new Set(pharmacies.map(p => `${p.lat.toFixed(6)},${p.lng.toFixed(6)}`));
    const allMedicinesFlat = Object.values(medicineCategories).flatMap(c => c.medicines);
    osmElements.slice(0, 60).forEach((el, i) => {
        const name = (el.tags && (el.tags.name || el.tags.operator)) || 'Аптека';
        let address = '';
        if (el.tags) {
            if (el.tags['addr:street']) address += el.tags['addr:street'];
            if (el.tags['addr:housenumber']) address += (address ? ' ' : '') + el.tags['addr:housenumber'];
            if (!address && el.tags['addr:place']) address = el.tags['addr:place'];
            if (!address && el.tags['addr:city']) address = el.tags['addr:city'];
            if (!address && el.tags.operator) address = el.tags.operator;
        }
        if (!address) address = 'г. Бишкек';
        const phone = el.tags && (el.tags.phone || el.tags['contact:phone'] || el.tags['contact:tel'] || null);
        const lat = el.lat || (el.center && el.center.lat) || null;
        const lng = el.lng || (el.center && el.center.lon) || null;
        if (!lat || !lng) return;
        const key = `${lat.toFixed(6)},${lng.toFixed(6)}`;
        if (!existsKey.has(key)) {
            // deterministic medicine assignment (6 items) using rotating window
            const start = i % allMedicinesFlat.length;
            const meds = [];
            for (let k = 0; k < 6; k++) meds.push(allMedicinesFlat[(start + k) % allMedicinesFlat.length]);
            pharmacies.push({
                name: name,
                address: address,
                lat: parseFloat(lat),
                lng: parseFloat(lng),
                phone: phone || null,
                medicines: meds
            });
            existsKey.add(key);
        }
    });
    // console log helps debugging when opening index.html in browser console
    console.log(`Appended ${osmElements.length} embedded OSM pharmacies (total now: ${pharmacies.length})`);
})();
