import { FilterType } from "./types";

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "すべて", value: "all" },
  { label: "未完了", value: "active" },
  { label: "完了済み", value: "completed" },
];

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-slate-50 text-xs text-slate-500">
      <span className="font-medium">
        {activeCount} 件のタスクが残っています
      </span>

      <div className="flex gap-1">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-2.5 py-1 rounded-md transition-colors font-medium ${
              filter === value
                ? "bg-blue-500 text-white"
                : "text-slate-500 hover:bg-slate-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-slate-400 hover:text-red-400 transition-colors font-medium"
        >
          完了を削除 ({completedCount})
        </button>
      )}
    </div>
  );
}
