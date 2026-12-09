import type { Car } from '../shared/cars'

export async function fetchCars(signal?: AbortSignal): Promise<Car[]> {
  const res = await fetch('/api/cars', { signal })
  if (!res.ok) throw new Error(`Не удалось загрузить каталог (${res.status})`)
  return res.json()
}

export interface TestDriveInput {
  carId: string
  name: string
  phone: string
  date: string
}

export async function sendTestDrive(input: TestDriveInput): Promise<void> {
  const res = await fetch('/api/test-drive', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(data?.error ?? `Ошибка отправки (${res.status})`)
  }
}
