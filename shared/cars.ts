// Данные каталога. Используются и Worker-ом (API), и фронтендом (типы).

export type BodyStyle = 'sedan' | 'limousine' | 'suv' | 'coupe' | 'liftback'
export type Powertrain = 'Бензин' | 'Гибрид' | 'Электро'

export interface CarColor {
  name: string
  hex: string
}

export interface CarPhoto {
  /** Путь к файлу в public/ */
  src: string
  author: string
  license: string
  licenseUrl: string
  /** Страница файла на Wikimedia Commons */
  sourceUrl: string
}

export interface Car {
  id: string
  photo: CarPhoto
  model: string
  tagline: string
  description: string
  body: BodyStyle
  bodyLabel: string
  year: number
  /** Цена, тенге */
  priceKzt: number
  powertrain: Powertrain
  powerHp: number
  torqueNm: number
  /** Разгон 0–100 км/ч, секунды */
  acceleration: number
  topSpeedKmh: number
  /** Запас хода (для электромобилей), км */
  rangeKm?: number
  /** Расход (для ДВС/гибридов), л/100 км */
  consumption?: number
  seats: number
  colors: CarColor[]
  features: string[]
}

// Все фото — Wikimedia Commons, CC BY-SA 4.0, уменьшены до 1280 px по ширине.
const photo = (id: string, author: string, commonsFile: string): CarPhoto => ({
  src: `/cars/${id}.jpg`,
  author,
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  sourceUrl: `https://commons.wikimedia.org/wiki/File:${commonsFile}`,
})

// Характеристики и цены ориентировочные — это демо-каталог.
// Цены в тенге: пересчёт из USD по курсу ≈ 465,4 ₸ (09.12.2026), округление до 100 000 ₸.
export const cars: Car[] = [
  {
    id: 'c-class',
    photo: photo('c-class', 'Damian B Oh', 'Mercedes-Benz_W206_C_300_4MATIC_AMG_Line_Polar_White_(5).jpg'),
    model: 'C 300 4MATIC',
    tagline: 'Компактная роскошь на каждый день',
    description:
      'Динамичный седан с мягким гибридным мотором, цифровым салоном MBUX и полным приводом 4MATIC. Идеален и для города, и для дальних поездок.',
    body: 'sedan',
    bodyLabel: 'Седан',
    year: 2026,
    priceKzt: 23_200_000,
    powertrain: 'Гибрид',
    powerHp: 258,
    torqueNm: 400,
    acceleration: 6.2,
    topSpeedKmh: 250,
    consumption: 7.1,
    seats: 5,
    colors: [
      { name: 'Полярный белый', hex: '#f1f2f4' },
      { name: 'Обсидиан чёрный', hex: '#15171b' },
      { name: 'Селенитовый серый', hex: '#6d7480' },
      { name: 'Бриллиантовый синий', hex: '#1f4f8f' },
    ],
    features: ['Дисплей MBUX 11,9″', 'Адаптивный круиз-контроль', 'Пакет ambient-освещения', 'Беспроводная зарядка'],
  },
  {
    id: 's-class',
    photo: photo('s-class', 'Alexander-93', 'Mercedes-Benz_W223_1X7A7340.jpg'),
    model: 'S 580 4MATIC',
    tagline: 'Эталон представительского класса',
    description:
      'Флагманский седан: пневмоподвеска, задняя ось с доворотом, салон с массажем и звук Burmester 3D. Двигатель V8 с мягкой гибридной системой.',
    body: 'limousine',
    bodyLabel: 'Лимузин',
    year: 2026,
    priceKzt: 57_900_000,
    powertrain: 'Гибрид',
    powerHp: 503,
    torqueNm: 700,
    acceleration: 4.4,
    topSpeedKmh: 250,
    consumption: 9.6,
    seats: 5,
    colors: [
      { name: 'Обсидиан чёрный', hex: '#15171b' },
      { name: 'Высокотехнологичный серебристый', hex: '#b9bec6' },
      { name: 'Рубиновый красный', hex: '#7d1428' },
      { name: 'Графитовый серый', hex: '#444a54' },
    ],
    features: ['Пневмоподвеска AIRMATIC', 'Звук Burmester 3D', 'Кресла с массажем', 'Ночное видение'],
  },
  {
    id: 'g-class',
    photo: photo('g-class', 'Dinkun Chen', 'MERCEDES-AMG_G_63_(W463)HONG_KONG.jpg'),
    model: 'G 63 AMG',
    tagline: 'Легенда бездорожья с характером AMG',
    description:
      'Культовый рамный внедорожник с 4,0-литровым битурбо V8, тремя блокировками дифференциалов и узнаваемым силуэтом, неизменным десятилетиями.',
    body: 'suv',
    bodyLabel: 'Внедорожник',
    year: 2026,
    priceKzt: 86_100_000,
    powertrain: 'Бензин',
    powerHp: 585,
    torqueNm: 850,
    acceleration: 4.5,
    topSpeedKmh: 220,
    consumption: 13.8,
    seats: 5,
    colors: [
      { name: 'Оливковый', hex: '#4a5240' },
      { name: 'Обсидиан чёрный', hex: '#15171b' },
      { name: 'Полярный белый', hex: '#f1f2f4' },
      { name: 'Мануфактурный оранжевый', hex: '#c4571c' },
    ],
    features: ['Три блокировки дифференциалов', 'Спортивная выхлопная система AMG', 'Кожа nappa', 'Обзор 360°'],
  },
  {
    id: 'amg-gt',
    photo: photo('amg-gt', 'Alexander-93', 'Mercedes-AMG_C192_GT_63_S_E_Performance_IMG_9255.jpg'),
    model: 'AMG GT 63 4MATIC+',
    tagline: 'Спорткар, созданный в Аффальтербахе',
    description:
      'Низкий и стремительный купе-гранд-турер с ручной сборкой двигателя, активной аэродинамикой и интеллектуальным полным приводом.',
    body: 'coupe',
    bodyLabel: 'Купе',
    year: 2026,
    priceKzt: 82_800_000,
    powertrain: 'Бензин',
    powerHp: 577,
    torqueNm: 800,
    acceleration: 3.2,
    topSpeedKmh: 315,
    consumption: 11.9,
    seats: 4,
    colors: [
      { name: 'Огненный красный', hex: '#b3151f' },
      { name: 'Обсидиан чёрный', hex: '#15171b' },
      { name: 'Солнечный жёлтый', hex: '#e8b922' },
      { name: 'Магно-серый', hex: '#8a8f95' },
    ],
    features: ['Активная аэродинамика', 'Керамические тормоза', 'Спорт-кресла AMG Performance', 'Режим Race'],
  },
  {
    id: 'eqs',
    photo: photo('eqs', 'Trans-nyan', '2023_Mercedes-Benz_EQS_580_grey_front_three_quarter.jpg'),
    model: 'EQS 580 4MATIC',
    tagline: 'Будущее класса люкс — полностью электрическое',
    description:
      'Электрический лифтбек на платформе EVA2 с экраном MBUX Hyperscreen, быстрой зарядкой и запасом хода более 600 км.',
    body: 'liftback',
    bodyLabel: 'Лифтбек',
    year: 2026,
    priceKzt: 59_100_000,
    powertrain: 'Электро',
    powerHp: 516,
    torqueNm: 855,
    acceleration: 4.3,
    topSpeedKmh: 210,
    rangeKm: 640,
    seats: 5,
    colors: [
      { name: 'Высокотехнологичный серебристый', hex: '#b9bec6' },
      { name: 'Обсидиан чёрный', hex: '#15171b' },
      { name: 'Изумрудный', hex: '#0f5a52' },
      { name: 'Полярный белый', hex: '#f1f2f4' },
    ],
    features: ['Экран MBUX Hyperscreen', 'Зарядка до 200 кВт', 'Рекуперация в 3 режимах', 'Задняя ось с доворотом 10°'],
  },
]

export function findCar(id: string): Car | undefined {
  return cars.find((c) => c.id === id)
}
