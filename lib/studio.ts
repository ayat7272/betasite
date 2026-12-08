export const studio = {
 name: 'Aurum Detailing',
 phone: '+7 702 101 10 18',
 tel: 'tel:+77021011018',
 whatsapp: 'https://wa.me/77021011018',
 instagram: 'https://www.instagram.com/aurum__workshop/',
 map: 'https://2gis.kz/almaty/firm/70000001062845596',
 photos: 'https://2gis.kz/almaty/firm/70000001062845596/tab/photos',
 reviews: 'https://2gis.kz/almaty/firm/70000001062845596/tab/reviews',
 address: 'Алматы, улица Бурхан, 32',
};

export function whatsappLink(service = 'детейлинг') {
 return `${studio.whatsapp}?text=${encodeURIComponent(`Здравствуйте! Интересует услуга: ${service}. Подскажите стоимость и доступное время для записи.`)}`;
}

export const services = [
 { id: '01', title: 'Полировка кузова', category: 'Кузов', description: 'Внимание к лакокрасочному покрытию и выразительному блеску автомобиля.', detail: 'Подбор вида полировки — после оценки состояния покрытия.', icon: 'sparkles' },
 { id: '02', title: 'Оклейка плёнкой', category: 'Кузов', description: 'Защита и новый характер вашего автомобиля. Обсудите зоны оклейки со студией.', detail: 'Материал, объём и условия работ уточняются индивидуально.', icon: 'shield' },
 { id: '03', title: 'Химчистка салона', category: 'Салон', description: 'Забота о пространстве, в котором проходит ваша жизнь за рулём.', detail: 'Состав работ зависит от материалов и состояния салона.', icon: 'interior' },
 { id: '04', title: 'Покраска автомобиля', category: 'Кузов', description: 'Восстановление внешнего вида кузова с вниманием к цвету и деталям.', detail: 'Возможность локальной покраски и сроки — после осмотра.', icon: 'paint' },
 { id: '05', title: 'Удаление вмятин', category: 'Кузов', description: 'Исправление геометрии повреждённых участков без покраски, когда это возможно.', detail: 'Применимость метода PDR определяет специалист.', icon: 'dent' },
 { id: '06', title: 'Шумоизоляция', category: 'Салон', description: 'Больше внимания к комфорту и акустике внутри автомобиля.', detail: 'Зоны обработки и материалы согласовываются со студией.', icon: 'sound' },
];

// Short excerpts, 22 words total, from the linked public 2GIS reviews.
export const reviews = [
 {name:'Диана Мусаева', text:'качественно быстро', initials:'ДМ'},
 {name:'Ramazan Leskhodza', text:'Отличный сервис, ребята профессионалы своего дела', initials:'RL'},
 {name:'Критик Алматы', text:'Работают профессионально! Большое спасибо Александру за покраску моей машины, хорошо подобрали цвет.', initials:'КА'},
];
