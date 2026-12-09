import { useEffect, useState } from 'react'
import { fetchCars } from '../api'
import type { Car } from '../types'

interface CarsState {
  cars: Car[]
  loading: boolean
  error: string | null
}

/** Загружает каталог автомобилей с API один раз при монтировании. */
export function useCars(): CarsState {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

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

  return { cars, loading, error }
}
