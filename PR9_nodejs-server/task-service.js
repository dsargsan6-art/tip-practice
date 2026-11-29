// task-service.js
const tasks = [
  { id: 1, title: 'Настроить проект React', completed: true },
  { id: 2, title: 'Написать кастомный хук useTaskData', completed: false },
  { id: 3, title: 'Реализовать сервер на Node.js', completed: true },
  { id: 4, title: 'Подготовить отчёт', completed: false },
];
let nextId = 5;

function getTasks(completed) {
  if (completed === undefined) return tasks;
  return tasks.filter((t) => t.completed === completed);
}

function addTask(draft) {
  const task = { id: nextId++, title: draft.title.trim(), completed: false };
  tasks.push(task);
  return task;
}

module.exports = { getTasks, addTask };
