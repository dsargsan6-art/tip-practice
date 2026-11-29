// server.js
const http = require('http');
const { handleRequest } = require('./routes');

const PORT = 5505;
http
  .createServer((req, res) => {
    handleRequest(req, res).catch(() => {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ errors: ['Внутренняя ошибка сервера'] }));
    });
  })
  .listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
