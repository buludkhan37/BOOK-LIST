# Список книг

## Приложение для управления списком книг и авторов.

#### Проект реализован на Angular 21 с использованием современных возможностей фреймворка. Архитектура и функциональность соответствуют требованиям задания.

### Git

#### Проект был разработан локально и после завершения загружен в репозиторий на GitHub. В рабочем процессе использую Git с осмысленной историей коммитов и ветвлением.

## Технологии

- **Angular 21** — zoneless, standalone components, signals, `httpResource`, `effect`
- **PrimeNG 21** — UI-компоненты (таблицы, формы, диалоги, меню)
- **TypeScript**
- **json-server** — имитация REST API с серверной фильтрацией
- **Vitest 4** — модульные и интеграционные тесты (нативная поддержка Angular 21)
- **Playwright** — e2e тесты
- **Prettier** — форматирование кода

## Функционал

- **Список книг** — таблица PrimeNG с реактивной серверной фильтрацией через `httpResource`:
  - Поиск по названию и описанию
  - Мультиселект по автору и языку
  - Диапазон по числу страниц
  - Селект по жанру
- **Карточка книги** — создание и редактирование (Reactive Forms + `httpResource` + `effect`)
- **Управление авторами** — CRUD через диалог с `httpResource.reload()`
- **API Interceptor** — `apiUrlInterceptor` подставляет base URL через `InjectionToken`
- **Очистка подписок** — `takeUntilDestroyed`

## Установка

```bash
npm install
npx playwright install    # для e2e тестов
```

## Запуск

```bash
npm start           # Angular (4200) + json-server (3000) одновременно
npm run start:app   # только Angular
npm run start:api   # только json-server
```

## Тестирование

```bash
npm test            # Vitest — модульные и интеграционные тесты
npm run test:e2e    # Playwright — e2e тесты
npm run test:e2e:ui # Playwright с UI
```

## Структура проекта

```
src/app/
├── models/
│   ├── book.model.ts                — типы Book, BookFilter
│   └── author.model.ts              — тип Author
├── services/
│   ├── book.service.ts              — мутации книг (create, update)
│   ├── book.service.spec.ts         — тесты BookService
│   ├── author.service.ts            — мутации авторов (create, update, delete)
│   └── author.service.spec.ts       — тесты AuthorService
├── interceptors/
│   └── api-url.interceptor.ts       — подстановка API_BASE_URL
├── components/
│   ├── book-list/                   — список книг (httpResource + signal фильтры + debounce)
│   │   ├── book-list.component.ts
│   │   ├── book-list.component.html
│   │   ├── book-list.component.scss
│   │   └── book-list.component.spec.ts
│   ├── book-form/                   — карточка книги (Reactive Forms + httpResource + effect)
│   │   ├── book-form.component.ts
│   │   ├── book-form.component.html
│   │   ├── book-form.component.scss
│   │   └── book-form.component.spec.ts
│   └── author-list/                 — авторы (httpResource + dialog signal + reload)
│       ├── author-list.component.ts
│       ├── author-list.component.html
│       └── author-list.component.scss
├── app.routes.ts                    — маршруты с lazy loading
├── app.config.ts                    — PrimeNG, HttpClient + interceptor
└── app.ts                           — корневой компонент (inline template)
e2e/
└── books.spec.ts                    — Playwright e2e тесты
db.json                              — seed-данные (8 книг, 5 авторов)
```
