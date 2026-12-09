import { useEffect, useRef } from 'react'
import type { Car } from '../types'
import { CarDetails } from './CarDetails'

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
