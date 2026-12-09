import type { Car } from '../types'
import { PhotoCredits } from './PhotoCredits'

interface Props {
  cars: Car[]
}

export function Footer({ cars }: Props) {
  return (
    <footer className="footer" id="contacts">
      <div className="container footer-inner">
        <div>
          <strong>Stern Motors</strong>
          <p className="muted small">Демо-проект автосалона. Цены и характеристики ориентировочные.</p>
        </div>
        <div className="muted small">Пн–Вс · 9:00–21:00</div>
      </div>
      <PhotoCredits cars={cars} />
    </footer>
  )
}
