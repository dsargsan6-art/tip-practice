const FILTERS = [
  { key: 'all', label: 'Все' },
  { key: 'active', label: 'В работе' },
  { key: 'completed', label: 'Завершенные' },
];

function TaskFilters({ current, onChange }) {
  return (
    <div className="filters">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          className={current === f.key ? 'filter active' : 'filter'}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
export default TaskFilters;
