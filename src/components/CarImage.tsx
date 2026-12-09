import { useState } from 'react'
import type { Car } from '../../shared/cars'
import { CarArt } from './CarArt'

interface Props {
  car: Car
  /** Первые экраны грузим сразу, остальное — лениво */
  eager?: boolean
}

// Фото с Commons; если файл не загрузился — рисуем силуэт кузова.
export function CarImage({ car, eager = false }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) return <CarArt body={car.body} color={car.colors[0].hex} />

  return (
    <img
      src={car.photo.src}
      alt={`Mercedes-Benz ${car.model}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
