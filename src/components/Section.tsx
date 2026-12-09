import { useId, type ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
}

// Раздел страницы: заголовок, а под ним то, что передали внутрь
export function Section({ title, children }: Props) {
  const headingId = useId()

  return (
    <section className="container section" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {children}
    </section>
  )
}
