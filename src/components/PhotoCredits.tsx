import type { Car } from '../types'

interface Props {
  cars: Car[]
}

// Требование лицензии CC BY-SA: указываем авторов фото
export function PhotoCredits({ cars }: Props) {
  if (cars.length === 0) return null

  return (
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
  )
}
