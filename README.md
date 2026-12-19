# Auto Parts DB Project

Учебный проект по дисциплине «Базы данных»: проектирование и реализация базы данных для магазина автозапчастей.

Проект демонстрирует полный цикл разработки: от концептуальной модели и нормализации до реализации на PostgreSQL + Sequelize + Node.js/Express в Docker, с CRUD API, сырыми SQL-запросами и документацией Swagger.

## Стек

- Node.js 18 / Express
- Sequelize ORM
- PostgreSQL 15
- Docker / Docker Compose
- Swagger (OpenAPI 3.0)

## Структура БД

Проект включает 8 таблиц:

- categories — категории запчастей (иерархия)
- parts — запчасти
- price_lists — списки цен
- price_items — цены запчастей в списках
- sales — продажи
- sale_items — позиции продаж
- customers — покупатели
- employees — сотрудники

## Схема БД

![Схема БД](db-schema.png)

## Установка и запуск

```bash
git clone https://github.com/libertadivita/auto-parts-db-project.git
cd auto-parts-db-project
cp .env.sample .env
docker compose up -d --build
```

После запуска приложение доступно на http://localhost:6868.

## Использование

- API: http://localhost:6868/api/...
- Swagger UI: http://localhost:6868/api-docs
- Примеры эндпоинтов:
  - GET /api/categories
  - POST /api/parts
  - GET /api/parts/{id}/categoryname
  - GET /api/sales/revenue?date=2026-12-11
  - GET /api/employees/{id}/sales-stats

## Документация

- Интерактивная документация API: http://localhost:6868/api-docs
- Исходный код маршрутов: auto-parts-app/app/routes

## Вклад

Проект учебный. Предложения и исправления приветствуются через issues и pull requests.

## Лицензия

Учебный проект. Лицензия не задана.

## Контактная информация

- GitHub: https://github.com/libertadivita
- Автор: Шевченко-Афузов Руслан, гр. И-1-25

## Благодарности

Методические материалы по курсу «Базы данных», преподаватель, open-source-сообщество Express, Sequelize и PostgreSQL.