const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
];

export default function TaskFilter({ filter, onFilterChange }) {
  return (
    <div>
      {FILTERS.map(({ value, label }) => (
        <button key={value} onClick={() => onFilterChange(value)}>
          {label}
        </button>
      ))}
      <p>Current filter: {filter}</p>
    </div>
  );
}
