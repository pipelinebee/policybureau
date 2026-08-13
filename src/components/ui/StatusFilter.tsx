type StatusFilterProps = {
  action: string;
  current: string;
  options: { value: string; label: string }[];
};

export default function StatusFilter({ action, current, options }: StatusFilterProps) {
  return (
    <form action={action} method="GET" className="flex items-end gap-2">
      <div>
        <label htmlFor="status-filter" className="mb-1 block text-xs font-medium text-slate">
          Filter by status
        </label>
        <select
          id="status-filter"
          name="status"
          defaultValue={current}
          className="rounded-input border border-rule bg-surface px-3 py-2 text-sm text-ink focus:outline-none focus:border-bureau"
        >
          <option value="">All statuses</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="rounded-input border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-bureau hover:text-bureau"
      >
        Apply
      </button>
    </form>
  );
}
