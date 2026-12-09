import type { PowertrainFilterValue } from '../types'

const FILTERS: PowertrainFilterValue[] = ['Все', 'Бензин', 'Гибрид', 'Электро']

interface Props {
  value: PowertrainFilterValue
  onChange: (value: PowertrainFilterValue) => void
}

export function PowertrainFilter({ value, onChange }: Props) {
  return (
    <div className="filters" role="group" aria-label="Тип двигателя">
      {FILTERS.map((f) => (
        <button key={f} className={`chip ${f === value ? 'active' : ''}`} onClick={() => onChange(f)}>
          {f}
        </button>
      ))}
    </div>
  )
}
