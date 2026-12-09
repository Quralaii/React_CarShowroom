import { useEffect, useMemo, useState } from 'react'
import type { Car, Powertrain } from '../shared/cars'
import { fetchCars } from './api'
import { CarCard } from './components/CarCard'
import { CarDialog } from './components/CarDialog'
import { SearchBar } from './components/SearchBar'

const FILTERS: ('Все' | Powertrain)[] = ['Все', 'Бензин', 'Гибрид', 'Электро']

// «c300», «C 300» и «c-300» ищутся одинаково: оставляем только буквы и цифры
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9а-яё]/g, '')

const matchesQuery = (car: Car, query: string) => {
  const q = normalize(query)
  return q === '' || normalize(`Mercedes-Benz ${car.model} ${car.id}`).includes(q)
}

export default function App() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Все')
  const [selected, setSelected] = useState<Car | null>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetchCars(controller.signal)
      .then(setCars)
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return
        setError(e instanceof Error ? e.message : 'Ошибка загрузки')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  const visible = useMemo(
    () => cars.filter((c) => (filter === 'Все' || c.powertrain === filter) && matchesQuery(c, query)),
    [cars, filter, query],
  )

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#top">
            <span className="logo-mark" aria-hidden="true">
              ✦
            </span>
            Stern Motors
          </a>
          <nav>
            <a href="#catalog">Каталог</a>
            <a href="#contacts">Контакты</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <div className="eyebrow">Официальный автосалон</div>
            <h1>
              Mercedes-Benz.
              <br />
              <span>Лучшее или ничего.</span>
            </h1>
            <p className="lead">
              Пять моделей на любой вкус: от динамичного седана C-Class до электрического флагмана EQS. Выберите
              цвет, изучите характеристики и запишитесь на тест-драйв.
            </p>
            <a className="btn btn-primary" href="#catalog">
              Смотреть модели
            </a>
          </div>
        </section>

        <section className="container catalog" id="catalog">
          <div className="catalog-head">
            <h2>Модели в наличии</h2>
            <div className="filters" role="group" aria-label="Тип двигателя">
              {FILTERS.map((f) => (
                <button key={f} className={`chip ${f === filter ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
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
        </section>
      </main>

      <footer className="footer" id="contacts">
        <div className="container footer-inner">
          <div>
            <strong>Stern Motors</strong>
            <p className="muted small">Демо-проект автосалона. Цены и характеристики ориентировочные.</p>
          </div>
          <div className="muted small">Пн–Вс · 9:00–21:00</div>
        </div>
        {cars.length > 0 && (
          <div className="container credits muted small">
            <strong>Источники фото</strong> (Wikimedia Commons; изображения уменьшены, в карточках обрезаны по кадру):
            <ul>
              {cars.map((c) => (
                <li key={c.id}>
                  {c.model} —{' '}
                  <a href={c.photo.sourceUrl} target="_blank" rel="noreferrer">
                    {c.photo.author}
                  </a>
                  ,{' '}
                  <a href={c.photo.licenseUrl} target="_blank" rel="noreferrer">
                    {c.photo.license}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </footer>

      <CarDialog car={selected} onClose={() => setSelected(null)} />
    </>
  )
}
