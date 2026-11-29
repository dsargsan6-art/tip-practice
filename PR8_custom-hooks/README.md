# ПР8 — асинхронное состояние и кастомные хуки

Хук `useTaskData` (`src/useTaskData.js`) загружает задачи по HTTP и управляет
состояниями `tasks`, `isLoading`, `error`. В хуке оставлен временный
`console.log(isLoading, tasks.length)`.

**Нужен запущенный сервер из `../PR9_nodejs-server`** (порт 5505).

```bash
# терминал 1
cd ../PR9_nodejs-server
node server.js

# терминал 2
cd PR8_custom-hooks
npm install
npm run dev
```
В консоли DevTools (F12 → Console) после обновления страницы: `true 0`, затем `false 4`.
