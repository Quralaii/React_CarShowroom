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

## Деплой и CI/CD

Production: https://react_carshowroom.kuralaiadilbek1.workers.dev (Worker `react_carshowroom`).

- **Проверка:** GitHub Actions (`.github/workflows/ci-cd.yml`) на каждый push и pull request запускает `npm run lint` и `npm run build`.
- **Деплой:** делает Cloudflare Workers Builds. Репозиторий подключается к воркеру в панели Cloudflare
  (Workers & Pages → `react_carshowroom` → Settings → Builds → Connect, ветка `main`).
  Команды сборки: `npx cf build` и `npx cf deploy --prebuilt`. Токены в GitHub не нужны.
- **Вручную:** `cf auth login`, затем `npm run deploy`.

## Структура

```
cloudflare.config.ts   конфиг Worker (плагин v2 не читает wrangler.jsonc)
worker/index.ts        API: GET /api/cars, GET /api/cars/:id, POST /api/test-drive
src/
  types.ts             типы: Car, CarPhoto, Powertrain и др.
  data/cars.ts         каталог из 5 моделей (его же импортирует Worker)
  api.ts, format.ts, search.ts   запросы к API, формат цены, логика поиска
  hooks/useCars.ts     загрузка каталога
  App.tsx              только собирает страницу
  components/          по одному компоненту в файле:
    Header, Hero, Section, Catalog, CarGrid, PowertrainFilter, SearchBar, CarCard,
    CarImage, CarArt, CarDialog, CarDetails, TestDriveForm, Footer, PhotoCredits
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
