import { useId } from 'react'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

// Поле поиска с кнопкой очистки. Управляется родителем.
export function SearchBar({ value, onChange, placeholder = 'Поиск по названию, например C 300 или G 63' }: Props) {
  const id = useId()

  return (
    <div className="search" role="search">
      <label htmlFor={id} className="sr-only">
        Поиск автомобилей по названию
      </label>
      <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onChange('')
        }}
      />
      {value && (
        <button type="button" className="search-clear" aria-label="Очистить поиск" onClick={() => onChange('')}>
          ×
        </button>
      )}
    </div>
  )
}
