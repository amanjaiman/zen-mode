import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DockItemProps {
  icon: ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
  isDark: boolean;
}

export function DockItem({
  icon,
  label,
  isActive,
  onClick,
  isDark,
}: DockItemProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative group flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300
        ${
          isActive
            ? isDark
              ? "bg-white/20 text-white"
              : "bg-black/10 text-black"
            : isDark
            ? "text-white/60 hover:bg-white/10 hover:text-white"
            : "text-slate-500 hover:bg-black/5 hover:text-slate-800"
        }
      `}
    >
      <div className="w-6 h-6 flex items-center justify-center">{icon}</div>
      <span className="text-[10px] font-medium opacity-0 group-hover:opacity-100 absolute -top-10 transition-all px-3 py-1.5 rounded-lg bg-black/80 text-white backdrop-blur-sm whitespace-nowrap pointer-events-none shadow-lg">
        {label}
        {/* Little arrow at the bottom of the tooltip */}
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black/80"></span>
      </span>
      {/* Active state styling handled by parent button background */}
    </motion.button>
  );
}

interface DockProps {
  children: ReactNode;
  isDark: boolean;
}

export function Dock({ children, isDark }: DockProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <div
        className={`flex items-center gap-2 px-3 py-3 rounded-[2rem] border shadow-2xl backdrop-blur-2xl transition-colors duration-500
          ${
            isDark
              ? "bg-slate-900/40 border-slate-700/50"
              : "bg-white/40 border-white/40"
          }
        `}
      >
        {children}
      </div>
    </div>
  );
}
