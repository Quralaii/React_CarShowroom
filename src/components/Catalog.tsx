import { useMemo, useState } from 'react'
import { matchesQuery } from '../search'
import type { Car, PowertrainFilterValue } from '../types'
import { CarCard } from './CarCard'
import { CarDialog } from './CarDialog'
import { PowertrainFilter } from './PowertrainFilter'
import { SearchBar } from './SearchBar'

interface Props {
  cars: Car[]
  loading: boolean
  error: string | null
}

export function Catalog({ cars, loading, error }: Props) {
  const [filter, setFilter] = useState<PowertrainFilterValue>('Все')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Car | null>(null)

  const visible = useMemo(
    () => cars.filter((c) => (filter === 'Все' || c.powertrain === filter) && matchesQuery(c, query)),
    [cars, filter, query],
  )

  return (
    <section className="container catalog" id="catalog">
      <div className="catalog-head">
        <h2>Модели в наличии</h2>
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

      <div className="grid">
        {visible.map((car) => (
          <CarCard key={car.id} car={car} onOpen={setSelected} />
        ))}
      </div>

      <CarDialog car={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
