# ПР9 — сервер на Node.js

Без внешних зависимостей. Порт 5505.

```bash
node server.js
```

| Метод | Адрес | Результат |
|-------|-------|-----------|
| GET  | `/api/tasks` | все задачи, 200 |
| GET  | `/api/tasks?completed=true` | только выполненные, 200 |
| GET  | `/api/tasks?completed=false` | только невыполненные, 200 |
| POST | `/api/tasks` | создание задачи, 201; при пустом/отсутствующем `title` — 400 |

Примеры:
```bash
curl -i "http://localhost:5505/api/tasks?completed=true"
curl -i -X POST -H "Content-Type: application/json" -d "{\"title\":\"   \"}" http://localhost:5505/api/tasks
```

Файлы: `server.js` (запуск), `routes.js` (маршруты), `task-service.js` (данные),
`validation.js` (проверка тела POST).
