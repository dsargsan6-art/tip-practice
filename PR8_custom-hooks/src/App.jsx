import { useState } from 'react';
import TaskList from './TaskList.jsx';
import TaskFilters from './TaskFilters.jsx';
import { useTaskData } from './useTaskData.js';

function App() {
  const [filter, setFilter] = useState('all');
  const { tasks, setTasks, isLoading, error } = useTaskData();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  function handleToggle(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  if (isLoading) return <p className="empty">Загрузка...</p>;
  if (error) return <p className="empty">Ошибка: {error}</p>;

  return (
    <div className="app">
      <h1>Список задач</h1>
      <TaskFilters current={filter} onChange={setFilter} />
      <TaskList tasks={filteredTasks} onToggle={handleToggle} />
    </div>
  );
}
export default App;
