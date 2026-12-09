import { useState } from 'react'
import { CarDialog } from './components/CarDialog'
import { CarGrid } from './components/CarGrid'
import { Catalog } from './components/Catalog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Section } from './components/Section'
import { useCars } from './hooks/useCars'
import type { Car } from './types'

const PREMIUM_FROM_KZT = 50_000_000

// Только собирает страницу из готовых частей
export default function App() {
  const { cars, loading, error } = useCars()
  const [selected, setSelected] = useState<Car | null>(null)

  const newCars = cars.filter((c) => c.isNew)
  const premiumCars = cars.filter((c) => c.priceKzt > PREMIUM_FROM_KZT)

  return (
    <>
      <Header />
      <main id="top">
        <Hero />

        {newCars.length > 0 && (
          <Section title="Новинки">
            <CarGrid cars={newCars} onOpen={setSelected} />
          </Section>
        )}

        <div id="catalog">
          <Section title="Все машины">
            <Catalog cars={cars} loading={loading} error={error} onOpen={setSelected} />
          </Section>
        </div>

        {premiumCars.length > 0 && (
          <Section title="Дороже 50 млн">
            <CarGrid cars={premiumCars} onOpen={setSelected} />
          </Section>
        )}
      </main>
      <Footer cars={cars} />

      <CarDialog car={selected} onClose={() => setSelected(null)} />
    </>
  )
}
