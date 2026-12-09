export type BodyStyle = 'sedan' | 'limousine' | 'suv' | 'coupe' | 'liftback'
export type Powertrain = 'Бензин' | 'Гибрид' | 'Электро'
/** Значение фильтра в каталоге: конкретный тип двигателя или «Все» */
export type PowertrainFilterValue = 'Все' | Powertrain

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
  /** Новинка: попадает в раздел «Новинки» */
  isNew: boolean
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
