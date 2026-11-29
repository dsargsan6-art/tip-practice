function TaskList({ tasks, onToggle }) {
  if (tasks.length === 0) {
    return <p className="empty">Список задач пуст</p>;
  }
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={task.completed ? 'done' : ''}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <span>{task.title}</span>
        </li>
      ))}
    </ul>
  );
}
export default TaskList;
