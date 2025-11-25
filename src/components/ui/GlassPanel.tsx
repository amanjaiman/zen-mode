import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { ReactNode } from "react";

interface GlassPanelProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
  isDark: boolean;
}

export function GlassPanel({
  isOpen,
  onClose,
  title,
  children,
  className = "",
  isDark,
}: GlassPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`fixed z-40 overflow-hidden flex flex-col ${className}
            ${
              isDark
                ? "bg-slate-900/60 border-slate-700/50 text-white"
                : "bg-white/60 border-white/40 text-slate-800"
            }
            backdrop-blur-xl border shadow-2xl rounded-3xl
          `}
          style={{
            boxShadow: isDark
              ? "0 20px 50px rgba(0,0,0,0.5)"
              : "0 20px 50px rgba(0,0,0,0.1)",
          }}
        >
          <div className="flex items-center justify-between p-6 pb-4 shrink-0">
            {title && (
              <h2 className="text-lg font-medium tracking-tight opacity-90">
                {title}
              </h2>
            )}
            <button
              onClick={onClose}
              className={`p-2 rounded-full transition-colors ${
                isDark
                  ? "hover:bg-white/10 text-white/70 hover:text-white"
                  : "hover:bg-black/5 text-slate-500 hover:text-slate-800"
              }`}
            >
              <X size={18} />
            </button>
          </div>
          <div className="p-6 pt-0 h-full overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
