import { useMemo, useState } from 'react'
import { matchesQuery } from '../search'
import type { Car, PowertrainFilterValue } from '../types'
import { CarGrid } from './CarGrid'
import { PowertrainFilter } from './PowertrainFilter'
import { SearchBar } from './SearchBar'

interface Props {
  cars: Car[]
  loading: boolean
  error: string | null
  onOpen: (car: Car) => void
}

// Все машины с фильтром по двигателю и поиском по названию
export function Catalog({ cars, loading, error, onOpen }: Props) {
  const [filter, setFilter] = useState<PowertrainFilterValue>('Все')
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () => cars.filter((c) => (filter === 'Все' || c.powertrain === filter) && matchesQuery(c, query)),
    [cars, filter, query],
  )

  return (
    <>
      <div className="catalog-head">
        <PowertrainFilter value={filter} onChange={setFilter} />
      </div>

      <SearchBar value={query} onChange={setQuery} />

      {loading && <p className="muted">Загружаем каталог…</p>}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && visible.length === 0 && (
        <p className="muted">
          {query.trim() ? `Ничего не найдено по запросу «${query.trim()}».` : 'Нет моделей с таким типом двигателя.'}
        </p>
      )}

      <CarGrid cars={visible} onOpen={onOpen} />
    </>
  )
}
