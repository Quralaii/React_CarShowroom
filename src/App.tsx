import { Catalog } from './components/Catalog'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { useCars } from './hooks/useCars'

// Только собирает страницу из готовых частей
export default function App() {
  const { cars, loading, error } = useCars()

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Catalog cars={cars} loading={loading} error={error} />
      </main>
      <Footer cars={cars} />
    </>
  )
}
