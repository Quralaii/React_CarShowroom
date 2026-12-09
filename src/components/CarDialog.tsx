import { useEffect, useRef, useState } from 'react'
import type { Car } from '../../shared/cars'
import { formatPrice } from '../format'
import { CarArt } from './CarArt'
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
  const [colorIdx, setColorIdx] = useState(0)
  const color = car.colors[colorIdx]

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

          <div className="dialog-art">
            <CarArt body={car.body} color={color.hex} />
          </div>

          <div className="swatches" role="radiogroup" aria-label="Цвет кузова">
            {car.colors.map((c, i) => (
              <button
                key={c.name}
                role="radio"
                aria-checked={i === colorIdx}
                aria-label={c.name}
                title={c.name}
                className={`swatch ${i === colorIdx ? 'active' : ''}`}
                style={{ background: c.hex }}
                onClick={() => setColorIdx(i)}
              />
            ))}
            <span className="muted small">{color.name}</span>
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
            <span className="muted small">Цена от</span> {formatPrice(car.priceUsd)}
          </div>

          <TestDriveForm carId={car.id} />
        </section>
      </div>
    </div>
  )
}
