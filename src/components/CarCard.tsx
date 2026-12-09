import type { Car } from '../../shared/cars'
import { formatPrice } from '../format'
import { CarImage } from './CarImage'

interface Props {
  car: Car
  onOpen: (car: Car) => void
}

export function CarCard({ car, onOpen }: Props) {
  return (
    <article className="card">
      <div className="card-art">
        <CarImage car={car} />
      </div>
      <div className="card-body">
        <div className="tags">
          <span className="tag">{car.bodyLabel}</span>
          <span className={`tag tag-${car.powertrain === 'Электро' ? 'ev' : 'default'}`}>{car.powertrain}</span>
        </div>
        <div className="eyebrow">Mercedes-Benz</div>
        <h3>{car.model}</h3>
        <p className="muted">{car.tagline}</p>

        <dl className="mini-stats">
          <div>
            <dt>Мощность</dt>
            <dd>{car.powerHp} л.с.</dd>
          </div>
          <div>
            <dt>0–100 км/ч</dt>
            <dd>{car.acceleration.toFixed(1)} с</dd>
          </div>
        </dl>

        <div className="card-footer">
          <div className="price">
            <span className="muted small">от</span> {formatPrice(car.priceKzt)}
          </div>
          <button className="btn" onClick={() => onOpen(car)}>
            Подробнее
          </button>
        </div>
      </div>
    </article>
  )
}
