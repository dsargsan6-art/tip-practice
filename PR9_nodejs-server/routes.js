// routes.js
const { getTasks, addTask } = require('./task-service');
const { validateTaskDraft } = require('./validation');

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*', // чтобы React-клиент мог обращаться к серверу
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // GET /api/tasks?completed=true|false
  if (req.method === 'GET' && url.pathname === '/api/tasks') {
    const param = url.searchParams.get('completed');
    if (param === null) return sendJson(res, 200, getTasks());
    if (param !== 'true' && param !== 'false') {
      return sendJson(res, 400, { errors: ['completed должен быть true или false'] });
    }
    return sendJson(res, 200, getTasks(param === 'true'));
  }

  // POST /api/tasks
  if (req.method === 'POST' && url.pathname === '/api/tasks') {
    let draft;
    try {
      draft = JSON.parse(await readBody(req));
    } catch {
      return sendJson(res, 400, { errors: ['Некорректный JSON в теле запроса'] });
    }
    const errors = validateTaskDraft(draft);
    if (errors.length > 0) {
      return sendJson(res, 400, { errors }); // 400 Bad Request
    }
    return sendJson(res, 201, addTask(draft));
  }

  sendJson(res, 404, { errors: ['Маршрут не найден'] });
}

module.exports = { handleRequest };
