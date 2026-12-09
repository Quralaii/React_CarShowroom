import { useState, type FormEvent } from 'react'
import { sendTestDrive } from '../api'

interface Props {
  carId: string
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done' } | { kind: 'error'; message: string }

const today = () => new Date().toISOString().slice(0, 10)

export function TestDriveForm({ carId }: Props) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setStatus({ kind: 'sending' })
    try {
      await sendTestDrive({
        carId,
        name: String(data.get('name') ?? ''),
        phone: String(data.get('phone') ?? ''),
        date: String(data.get('date') ?? ''),
      })
      setStatus({ kind: 'done' })
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Что-то пошло не так' })
    }
  }

  if (status.kind === 'done') {
    return (
      <div className="form-done" role="status">
        <strong>Заявка принята.</strong> Менеджер свяжется с вами, чтобы подтвердить время тест-драйва.
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h4>Записаться на тест-драйв</h4>
      <label>
        Имя
        <input name="name" required minLength={2} autoComplete="name" placeholder="Иван Иванов" />
      </label>
      <label>
        Телефон
        <input name="phone" type="tel" required autoComplete="tel" placeholder="+7 900 000-00-00" />
      </label>
      <label>
        Дата
        <input name="date" type="date" required min={today()} />
      </label>
      {status.kind === 'error' && (
        <p className="form-error" role="alert">
          {status.message}
        </p>
      )}
      <button className="btn btn-primary" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Отправляем…' : 'Отправить заявку'}
      </button>
    </form>
  )
}
