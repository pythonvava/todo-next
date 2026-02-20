"use client";

import { useState, KeyboardEvent } from "react";

interface TodoInputProps {
  onAdd: (text: string) => void;
  onToggleAll: () => void;
  hasItems: boolean;
}

export default function TodoInput({ onAdd, onToggleAll, hasItems }: TodoInputProps) {
  const [value, setValue] = useState("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onAdd(value);
      setValue("");
    }
  };

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <div className="flex items-center gap-3 px-4 py-4 border-b border-slate-100">
      {hasItems && (
        <button
          onClick={onToggleAll}
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          title="すべて完了/未完了に切り替え"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="新しいタスクを入力..."
        className="flex-1 text-slate-700 placeholder-slate-400 bg-transparent outline-none text-base"
        autoFocus
      />
      <button
        onClick={handleAdd}
        disabled={!value.trim()}
        className="flex-shrink-0 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-medium rounded-lg transition-colors"
      >
        追加
      </button>
    </div>
  );
}
