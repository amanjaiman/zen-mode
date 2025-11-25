import { useEffect, useState } from "react";
import { useMindfulInterruptions } from "../hooks/useMindfulInterruptions";
import { X } from "lucide-react";

interface MindfulInterruptionProps {
  isDark: boolean;
  onClose?: () => void; // If provided, we assume "Manual/Breathing Mode"
}

export function MindfulInterruption({
  isDark,
  onClose,
}: MindfulInterruptionProps) {
  // Hook usage for automatic interruptions
  const { currentMessage, dismiss, snooze } = useMindfulInterruptions();

  // Breathing animation state
  const [breathPhase, setBreathPhase] = useState<"inhale" | "hold" | "exhale">(
    "inhale"
  );

  useEffect(() => {
    if (onClose) {
      // Simple breathing loop: 4-4-4
      const runCycle = () => {
        setBreathPhase("inhale");
        setTimeout(() => setBreathPhase("hold"), 4000);
        setTimeout(() => setBreathPhase("exhale"), 8000);
      };

      runCycle();
      const interval = setInterval(runCycle, 12000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [onClose]);

  // MANUAL MODE (Breathing Exercise)
  if (onClose) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-12 rounded-[3rem] backdrop-blur-2xl shadow-2xl transition-all duration-500 border
            ${
              isDark
                ? "bg-slate-900/60 border-white/10 text-white"
                : "bg-white/60 border-white/40 text-slate-800"
            }
        `}
      >
        <div className="relative flex items-center justify-center w-64 h-64 mb-12">
          {/* Breathing Circle */}
          <div
            className={`absolute rounded-full blur-3xl transition-all duration-[4000ms] ease-in-out
                    ${
                      breathPhase === "inhale"
                        ? "w-64 h-64 opacity-40"
                        : breathPhase === "hold"
                        ? "w-64 h-64 opacity-40"
                        : "w-32 h-32 opacity-20"
                    }
                    ${isDark ? "bg-indigo-500" : "bg-blue-400"}
                `}
          />
          <div
            className={`absolute rounded-full border transition-all duration-[4000ms] ease-in-out
                    ${
                      breathPhase === "inhale"
                        ? "w-64 h-64 opacity-100 border-opacity-50"
                        : breathPhase === "hold"
                        ? "w-64 h-64 opacity-100 border-opacity-100"
                        : "w-24 h-24 opacity-100 border-opacity-50"
                    }
                    ${isDark ? "border-white" : "border-slate-800"}
                `}
          />
          <span className="relative z-10 text-3xl font-thin tracking-[0.2em] uppercase animate-pulse">
            {breathPhase}
          </span>
        </div>

        <p className="text-center font-light text-lg mb-8 max-w-xs opacity-80 leading-relaxed">
          Focus on your breath.
          <br />
          Inhale calm, exhale stress.
        </p>

        <button
          onClick={onClose}
          className={`px-8 py-3 rounded-full font-light tracking-widest uppercase text-sm transition-all duration-300 hover:scale-105 ${
            isDark ? "bg-white text-slate-900" : "bg-slate-900 text-white"
          }`}
        >
          Finish
        </button>
      </div>
    );
  }

  // AUTOMATIC MODE (Toast)
  if (!currentMessage) return null;

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-500">
      <div
        className={`backdrop-blur-xl rounded-2xl p-5 pr-12 shadow-2xl border flex items-center gap-5 max-w-md ${
          isDark
            ? "bg-slate-800/80 border-slate-700/50 text-white"
            : "bg-white/80 border-white/50 text-slate-800"
        }`}
      >
        <span className="text-2xl">🍃</span>
        <div>
          <p className="font-light text-base tracking-wide">{currentMessage}</p>
          <div className="flex gap-6 mt-3">
            <button
              onClick={() => snooze(5)}
              className="text-xs opacity-50 hover:opacity-100 uppercase tracking-widest font-bold transition-opacity"
            >
              Snooze
            </button>
            <button
              onClick={dismiss}
              className="text-xs opacity-50 hover:opacity-100 uppercase tracking-widest font-bold transition-opacity"
            >
              Dismiss
            </button>
          </div>
        </div>
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 p-1 opacity-30 hover:opacity-100 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
