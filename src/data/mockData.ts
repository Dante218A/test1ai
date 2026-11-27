import type { Project, ServiceItem, StepItem } from '../types/portfolio';

export const projects: Project[] = [
  {
    id: 1, title: 'NOVA / пространство идей', category: 'Веб-дизайн', type: 'Сайт для tech-стартапа', year: '2025',
    cover: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=85',
    description: 'Цифровая платформа для команды, которая меняет привычный взгляд на технологии.',
    challenge: 'Сложный продукт было трудно объяснить за первые секунды. Сайт выглядел как типовой SaaS и не отражал амбиции команды.',
    solution: 'Выстроили ясную историю вокруг продукта, создали модульную дизайн-систему и добавили выразительную типографику с яркими цветовыми акцентами.',
    result: 'Цельный digital-образ, понятная навигация и гибкая система страниц для дальнейшего роста.',
    gallery: ['https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1400&q=85']
  },
  {
    id: 2, title: 'SOMA / skincare ritual', category: 'Брендинг', type: 'Айдентика косметического бренда', year: '2025',
    cover: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=85',
    description: 'Тихая эстетика и честная забота о себе в новой визуальной системе бренда.',
    challenge: 'Молодому бренду ухода требовалось выделиться на насыщенном рынке и говорить с аудиторией спокойно, без визуального шума.',
    solution: 'Разработали лаконичный знак, теплую палитру, типографику и систему упаковки, которая подчеркивает тактильность продукта.',
    result: 'Узнаваемая айдентика, единый язык коммуникации и готовая система для digital и офлайн-носителей.',
    gallery: ['https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1400&q=85']
  },
  {
    id: 3, title: 'MONO / objects for living', category: 'Веб-дизайн', type: 'E-commerce для предметного дизайна', year: '2024',
    cover: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85',
    description: 'Интернет-магазин предметов, в котором каждая деталь говорит о качестве.',
    challenge: 'Большой каталог и разнообразие материалов мешали воспринимать коллекцию как единое целое.',
    solution: 'Собрали editorial-подачу, продумали сценарии выбора и сделали продуктовые страницы визуально чистыми и информативными.',
    result: 'Удобный путь от вдохновения к покупке и масштабируемая структура каталога.',
    gallery: ['https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85']
  },
  {
    id: 4, title: 'FORMA / architecture bureau', category: 'Брендинг', type: 'Стратегия и фирменный стиль', year: '2024',
    cover: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    description: 'Айдентика архитектурного бюро с фокусом на пропорции, свет и материал.',
    challenge: 'Нужно было уйти от ожидаемых архитектурных клише и создать сдержанный, но характерный образ.',
    solution: 'В основе — строгая сетка, кастомная типографика и графический прием, вдохновленный архитектурными планами.',
    result: 'Система носителей, которая одинаково уверенно работает в презентациях, на сайте и в печати.',
    gallery: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85']
  },
  {
    id: 5, title: 'OFFDAY / coffee culture', category: 'Веб-дизайн', type: 'Сайт городской кофейни', year: '2024',
    cover: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=85',
    description: 'Живой сайт для кофейни, которая превращает обычный день в маленький ритуал.',
    challenge: 'Коммуникация бренда была разрозненной, а актуальное меню и события сложно было найти.',
    solution: 'Создали теплую визуальную систему, лаконичную структуру и адаптивные блоки меню и событий.',
    result: 'Удобная точка контакта с гостями и целостная атмосфера бренда в онлайне.',
    gallery: ['https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85']
  },
  {
    id: 6, title: 'ATELIER / new perspective', category: 'Брендинг', type: 'Айдентика креативного пространства', year: '2023',
    cover: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85',
    description: 'Гибкая визуальная система для места, где встречаются люди и идеи.',
    challenge: 'Пространство объединяет разные форматы событий, поэтому бренд должен быть узнаваемым и при этом гибким.',
    solution: 'Разработали динамичную композиционную систему, контрастную типографику и набор шаблонов для афиш.',
    result: 'Айдентика, которая легко адаптируется к новым событиям, форматам и каналам.',
    gallery: ['https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85']
  }
];

export const services: ServiceItem[] = [
  { id: 1, number: '01', name: 'Digital / сайт', description: 'От стратегии и структуры до адаптивного дизайна, готового к разработке.', price: 'от €1 800', duration: '3–5 недель', features: ['Исследование и прототип', 'UI-концепция и дизайн-система', 'Адаптивные макеты', 'Подготовка к разработке'], featured: true },
  { id: 2, number: '02', name: 'Brand / айдентика', description: 'Визуальный язык бренда, который помогает быть узнаваемым и последовательным.', price: 'от €1 200', duration: '2–4 недели', features: ['Позиционирование и moodboard', 'Логотип и типографика', 'Цветовая система', 'Гайд по использованию'] },
  { id: 3, number: '03', name: 'Full / под ключ', description: 'Комплексный запуск: соединяем стратегию бренда и цифровой опыт в одну систему.', price: 'от €3 200', duration: '5–8 недель', features: ['Бренд-стратегия', 'Полная визуальная айдентика', 'Сайт и UI-kit', 'Сопровождение запуска'] }
];

export const steps: StepItem[] = [
  { id: 1, number: '01', title: 'Погружение', description: 'Знакомимся с задачей, аудиторией и контекстом. Фиксируем цели и критерии успеха.' },
  { id: 2, number: '02', title: 'Концепция', description: 'Исследуем направление, собираем референсы и находим точную визуальную идею.' },
  { id: 3, number: '03', title: 'Дизайн', description: 'Развиваем концепцию в цельную систему и проверяем ее на реальных сценариях.' },
  { id: 4, number: '04', title: 'Передача', description: 'Готовим файлы, документацию и сопровождаем команду на этапе запуска.' }
];