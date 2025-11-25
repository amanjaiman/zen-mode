import { useState } from "react";
import { usePriorities } from "../hooks/usePriorities";
import { Plus, Trash2, Check } from "lucide-react";

interface PrioritiesProps {
  isDark: boolean;
}

export function Priorities({ isDark }: PrioritiesProps) {
  const {
    priorities,
    addPriority,
    togglePriority,
    removePriority,
    canAddMore,
  } = usePriorities();

  const [newPriorityText, setNewPriorityText] = useState("");

  const handleAdd = () => {
    if (newPriorityText.trim() && canAddMore) {
      addPriority(newPriorityText.trim());
      setNewPriorityText("");
    }
  };

  return (
    <div
      className={`rounded-3xl p-5 backdrop-blur-xl border transition-colors duration-500
        ${
          isDark
            ? "bg-slate-900/40 border-slate-700/50"
            : "bg-white/40 border-white/40"
        }
    `}
    >
      <div className="space-y-2">
        {priorities.length === 0 ? (
          <div className="py-2 text-center opacity-50">
            <p
              className={`text-xs uppercase tracking-widest ${
                isDark ? "text-white" : "text-slate-800"
              }`}
            >
              No Tasks Set
            </p>
          </div>
        ) : (
          priorities.map((priority) => (
            <div
              key={priority.id}
              className={`group flex items-center gap-3 p-2 rounded-lg transition-all duration-200 ${
                isDark ? "hover:bg-white/5" : "hover:bg-white/40"
              }`}
            >
              <button
                onClick={() => togglePriority(priority.id)}
                className={`flex-shrink-0 w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-200 ${
                  priority.completed
                    ? isDark
                      ? "bg-white border-white text-slate-900"
                      : "bg-slate-900 border-slate-900 text-white"
                    : isDark
                    ? "border-white/30 hover:border-white/60"
                    : "border-slate-400 hover:border-slate-600"
                }`}
              >
                {priority.completed && <Check size={10} strokeWidth={3} />}
              </button>

              <span
                onClick={() => togglePriority(priority.id)}
                className={`flex-1 text-sm font-light cursor-pointer transition-all duration-200 ${
                  priority.completed ? "line-through opacity-40" : "opacity-90"
                } ${isDark ? "text-white" : "text-slate-800"}`}
              >
                {priority.text}
              </span>

              <button
                onClick={() => removePriority(priority.id)}
                className={`opacity-0 group-hover:opacity-100 p-1 rounded transition-all duration-200 ${
                  isDark
                    ? "hover:bg-white/10 text-white/50 hover:text-white"
                    : "hover:bg-black/5 text-slate-500 hover:text-slate-800"
                }`}
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      {canAddMore && (
        <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/10">
          <div className="relative">
            <input
              type="text"
              value={newPriorityText}
              onChange={(e) => setNewPriorityText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
              placeholder="Add task..."
              className={`w-full pl-3 pr-10 py-2 rounded-lg text-sm bg-transparent border-none focus:ring-0 focus:outline-none transition-all duration-300 ${
                isDark
                  ? "text-white placeholder-white/20"
                  : "text-slate-800 placeholder-slate-500/40"
              }`}
            />
            <button
              onClick={handleAdd}
              disabled={!newPriorityText.trim()}
              className={`absolute right-1 top-1/2 -translate-y-1/2 p-1 rounded transition-all duration-200 ${
                !newPriorityText.trim()
                  ? "opacity-0 scale-75 pointer-events-none"
                  : "opacity-100 scale-100"
              } ${
                isDark
                  ? "text-white hover:bg-white/10"
                  : "text-slate-900 hover:bg-black/5"
              }`}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
