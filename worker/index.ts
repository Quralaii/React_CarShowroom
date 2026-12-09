import { cars, findCar } from '../src/data/cars'

interface TestDriveRequest {
  carId?: unknown
  name?: unknown
  phone?: unknown
  date?: unknown
}

const json = (data: unknown, init?: ResponseInit) => Response.json(data, init)

async function handleTestDrive(request: Request): Promise<Response> {
  let body: TestDriveRequest
  try {
    body = (await request.json()) as TestDriveRequest
  } catch {
    return json({ error: 'Некорректный JSON' }, { status: 400 })
  }

  const { carId, name, phone, date } = body
  if (typeof carId !== 'string' || !findCar(carId)) {
    return json({ error: 'Неизвестный автомобиль' }, { status: 400 })
  }
  if (typeof name !== 'string' || name.trim().length < 2) {
    return json({ error: 'Укажите имя' }, { status: 400 })
  }
  if (typeof phone !== 'string' || phone.replace(/\D/g, '').length < 7) {
    return json({ error: 'Укажите корректный телефон' }, { status: 400 })
  }
  if (typeof date !== 'string' || Number.isNaN(Date.parse(date))) {
    return json({ error: 'Укажите дату' }, { status: 400 })
  }

  // Демо: заявка нигде не сохраняется. Для продакшена подключите D1/KV/Queue или email.
  return json({ ok: true, id: crypto.randomUUID() }, { status: 201 })
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)

    if (pathname === '/api/cars' && request.method === 'GET') {
      return json(cars)
    }

    const carMatch = pathname.match(/^\/api\/cars\/([a-z0-9-]+)$/)
    if (carMatch && request.method === 'GET') {
      const car = findCar(carMatch[1])
      return car ? json(car) : json({ error: 'Не найдено' }, { status: 404 })
    }

    if (pathname === '/api/test-drive' && request.method === 'POST') {
      return handleTestDrive(request)
    }

    return json({ error: 'Не найдено' }, { status: 404 })
  },
} satisfies ExportedHandler
