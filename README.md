# Stern Motors — автосалон Mercedes-Benz

Демо-приложение: **React 19 + Vite 8 + TypeScript + Cloudflare Vite plugin**.
Фронтенд (SPA) и API живут в одном Cloudflare Worker и запускаются в `workerd` прямо из `vite dev`.

## Команды

| Команда           | Что делает                                              |
| ----------------- | ------------------------------------------------------- |
| `npm run dev`     | dev-сервер Vite, Worker работает в workerd              |
| `npm run build`   | сборка (Worker + статика) и проверка типов `tsc -b`     |
| `npm run preview` | предпросмотр сборки в среде Workers                     |
| `npm run lint`    | oxlint                                                  |
| `npm run deploy`  | деплой через `cf deploy` (нужна авторизация `cf auth`)  |

## Структура

```
cloudflare.config.ts   конфиг Worker (плагин v2 не читает wrangler.jsonc)
worker/index.ts        API: GET /api/cars, GET /api/cars/:id, POST /api/test-drive
shared/cars.ts         каталог из 5 моделей и типы (общие для Worker и фронта)
src/                   React-приложение
  components/CarArt.tsx    SVG-силуэты кузовов с выбором цвета
  components/CarCard.tsx   карточка в каталоге
  components/CarDialog.tsx окно модели (<dialog>), характеристики, цвета
  components/TestDriveForm.tsx  заявка на тест-драйв
```

## Модели

C 300 4MATIC · S 580 4MATIC · G 63 AMG · AMG GT 63 4MATIC+ · EQS 580 4MATIC.
Цены и характеристики ориентировочные.

## Заметки

- Заявки на тест-драйв **не сохраняются** — Worker только валидирует и отвечает 201.
  Для продакшена подключите D1/KV/Queues или отправку email.
- `.cloudflare/` (сборка и сгенерированные типы) создаётся плагином при `dev`/`build`, в git не попадает.
  Поэтому `npm run build` сначала запускает `vite build`, а затем `tsc -b`.
- Изображения — векторные силуэты, а не фото: логотипов и фотографий Mercedes в проекте нет.
