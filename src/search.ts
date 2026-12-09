import type { Car } from './types'

// «c300», «C 300» и «c-300» ищутся одинаково: оставляем только буквы и цифры
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9а-яё]/g, '')

/** Подходит ли автомобиль под поисковый запрос (по названию модели). Пустой запрос подходит всем. */
export function matchesQuery(car: Car, query: string): boolean {
  const q = normalize(query)
  return q === '' || normalize(`Mercedes-Benz ${car.model} ${car.id}`).includes(q)
}
