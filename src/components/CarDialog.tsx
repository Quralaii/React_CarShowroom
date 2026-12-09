import { useEffect, useRef } from 'react'
import type { Car } from '../../shared/cars'
import { formatPrice } from '../format'
import { CarImage } from './CarImage'
import { TestDriveForm } from './TestDriveForm'

interface Props {
  car: Car | null
  onClose: () => void
}

export function CarDialog({ car, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (car && !dialog.open) dialog.showModal()
    if (!car && dialog.open) dialog.close()
  }, [car])

  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={onClose}
      onClick={(e) => {
        // клик по подложке закрывает окно
        if (e.target === ref.current) onClose()
      }}
    >
      {car && <CarDetails key={car.id} car={car} onClose={onClose} />}
    </dialog>
  )
}

function CarDetails({ car, onClose }: { car: Car; onClose: () => void }) {
  const specs: [string, string][] = [
    ['Мощность', `${car.powerHp} л.с.`],
    ['Крутящий момент', `${car.torqueNm} Н·м`],
    ['Разгон 0–100 км/ч', `${car.acceleration.toFixed(1)} с`],
    ['Максимальная скорость', `${car.topSpeedKmh} км/ч`],
    car.rangeKm ? ['Запас хода', `${car.rangeKm} км`] : ['Расход', `${car.consumption} л/100 км`],
    ['Мест', String(car.seats)],
  ]

  return (
    <div className="dialog-inner">
      <button className="close" onClick={onClose} aria-label="Закрыть">
        ×
      </button>

      <div className="dialog-grid">
        <section>
          <div className="eyebrow">Mercedes-Benz · {car.year}</div>
          <h2>{car.model}</h2>
          <p className="muted">{car.tagline}</p>

          <figure className="dialog-art">
            <CarImage car={car} eager />
            <figcaption className="muted small">
              Фото: {car.photo.author},{' '}
              <a href={car.photo.licenseUrl} target="_blank" rel="noreferrer">
                {car.photo.license}
              </a>
              ,{' '}
              <a href={car.photo.sourceUrl} target="_blank" rel="noreferrer">
                Wikimedia Commons
              </a>
            </figcaption>
          </figure>

          <div className="swatches">
            <span className="muted small">Доступные цвета:</span>
            {car.colors.map((c) => (
              <span key={c.name} className="swatch" style={{ background: c.hex }} title={c.name} role="img" aria-label={c.name} />
            ))}
          </div>
        </section>

        <section>
          <p>{car.description}</p>

          <dl className="specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <ul className="features">
            {car.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <div className="dialog-price">
            <span className="muted small">Цена от</span> {formatPrice(car.priceKzt)}
          </div>

          <TestDriveForm carId={car.id} />
        </section>
      </div>
    </div>
  )
}
