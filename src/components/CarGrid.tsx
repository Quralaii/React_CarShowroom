import type { Car } from '../types'
import { CarCard } from './CarCard'

interface Props {
  cars: Car[]
  onOpen: (car: Car) => void
}

export function CarGrid({ cars, onOpen }: Props) {
  return (
    <div className="grid">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onOpen={onOpen} />
      ))}
    </div>
  )
}
