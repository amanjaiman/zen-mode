import { useRef } from "react";
import { useQuickNotes } from "../hooks/useQuickNotes";
import { Plus, X, AlertCircle } from "lucide-react";

interface QuickNotesProps {
  isDark: boolean;
}

export function QuickNotes({ isDark }: QuickNotesProps) {
  const { notes, addNote, updateNote, deleteNote } = useQuickNotes();
  const scrollRef = useRef<HTMLDivElement>(null);

  // For the panel version, we will organize notes in a list
  // ignoring the x/y coordinates for now, treating it as a simple list.

  const handleAddNote = () => {
    addNote(0, 0); // Position doesn't matter in the list view
    // Scroll to bottom after adding
    setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 100);
  };

  return (
    <div className="flex flex-col h-full">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pr-1 pb-4 custom-scrollbar"
      >
        {notes.length === 0 ? (
          <div
            className={`flex flex-col items-center justify-center h-full text-center px-6 ${
              isDark ? "text-white/30" : "text-slate-400"
            }`}
          >
            <p className="text-sm">No notes yet.</p>
            <p className="text-xs mt-1">Capture your thoughts quickly.</p>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className={`group relative p-3 rounded-xl transition-all duration-200 border ${
                isDark
                  ? "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
                  : "bg-amber-50/50 border-amber-100/50 hover:bg-amber-50 hover:border-amber-200/50"
              }`}
            >
              <textarea
                value={note.text}
                onChange={(e) => updateNote(note.id, e.target.value)}
                placeholder="Type something..."
                className={`w-full bg-transparent resize-none outline-none text-sm min-h-[80px] ${
                  isDark
                    ? "text-white placeholder-white/20"
                    : "text-slate-800 placeholder-slate-400"
                }`}
              />
              <button
                onClick={() => deleteNote(note.id)}
                className={`absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 ${
                  isDark
                    ? "hover:bg-white/10 text-white/40 hover:text-white"
                    : "hover:bg-black/5 text-slate-400 hover:text-slate-800"
                }`}
              >
                <X size={14} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="pt-4 border-t border-black/5 dark:border-white/10">
        <button
          onClick={handleAddNote}
          className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
            isDark
              ? "bg-white text-slate-900 hover:bg-slate-200"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }`}
        >
          <Plus size={16} />
          New Note
        </button>
      </div>
    </div>
  );
}
