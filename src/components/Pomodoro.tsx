import { useState } from "react";
import { usePomodoro } from "../hooks/usePomodoro";
import { Play, Pause, RotateCcw, Settings } from "lucide-react";

interface PomodoroProps {
  isDark: boolean;
}

export function Pomodoro({ isDark }: PomodoroProps) {
  const {
    settings,
    mode,
    state,
    formattedTime,
    start,
    pause,
    reset,
    updateSettings,
  } = usePomodoro();

  const [showSettings, setShowSettings] = useState(false);
  const [focusInput, setFocusInput] = useState(settings.focusTime.toString());
  const [breakInput, setBreakInput] = useState(settings.breakTime.toString());

  const handleSaveSettings = () => {
    const focusTime = parseInt(focusInput, 10);
    const breakTime = parseInt(breakInput, 10);

    if (focusTime > 0 && breakTime > 0) {
      updateSettings({ focusTime, breakTime });
      setShowSettings(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <div className="text-center w-full">
        <div
          className={`text-xs font-medium mb-2 uppercase tracking-[0.2em] ${
            isDark ? "text-white/40" : "text-slate-500/60"
          }`}
        >
          {mode} Mode
        </div>
        <div
          className={`text-7xl font-thin mb-8 tabular-nums tracking-tight select-none ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        >
          {formattedTime}
        </div>

        <div className="flex gap-6 justify-center items-center mb-8">
          {state === "idle" || state === "paused" ? (
            <button
              onClick={start}
              className={`p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-lg ${
                isDark
                  ? "bg-white text-slate-900 hover:bg-slate-200"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <Play size={24} fill="currentColor" />
            </button>
          ) : (
            <button
              onClick={pause}
              className={`p-4 rounded-full transition-all duration-300 hover:scale-110 shadow-lg ${
                isDark
                  ? "bg-white text-slate-900 hover:bg-slate-200"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              <Pause size={24} fill="currentColor" />
            </button>
          )}

          <button
            onClick={reset}
            className={`p-4 rounded-full transition-all duration-300 hover:scale-110 ${
              isDark
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/5 text-slate-800 hover:bg-black/10"
            }`}
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      <button
        onClick={() => setShowSettings(!showSettings)}
        className={`flex items-center gap-2 text-xs font-medium uppercase tracking-wider transition-colors duration-300 ${
          isDark
            ? "text-white/40 hover:text-white/80"
            : "text-slate-500/60 hover:text-slate-800/80"
        }`}
      >
        <Settings size={14} />
        {showSettings ? "Hide Settings" : "Settings"}
      </button>

      {showSettings && (
        <div
          className={`mt-6 pt-6 border-t w-full animate-in slide-in-from-bottom-2 fade-in duration-300 space-y-4 ${
            isDark ? "border-white/10" : "border-black/5"
          }`}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className={`block text-[10px] uppercase font-bold mb-2 tracking-wider ${
                  isDark ? "text-white/50" : "text-slate-500/70"
                }`}
              >
                Focus (m)
              </label>
              <input
                type="number"
                value={focusInput}
                onChange={(e) => setFocusInput(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg text-sm bg-transparent border focus:outline-none transition-all duration-300 text-center font-mono ${
                  isDark
                    ? "border-white/20 text-white focus:border-white/50 focus:bg-white/5"
                    : "border-black/10 text-slate-800 focus:border-black/30 focus:bg-black/5"
                }`}
                min="1"
              />
            </div>
            <div>
              <label
                className={`block text-[10px] uppercase font-bold mb-2 tracking-wider ${
                  isDark ? "text-white/50" : "text-slate-500/70"
                }`}
              >
                Break (m)
              </label>
              <input
                type="number"
                value={breakInput}
                onChange={(e) => setBreakInput(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg text-sm bg-transparent border focus:outline-none transition-all duration-300 text-center font-mono ${
                  isDark
                    ? "border-white/20 text-white focus:border-white/50 focus:bg-white/5"
                    : "border-black/10 text-slate-800 focus:border-black/30 focus:bg-black/5"
                }`}
                min="1"
              />
            </div>
          </div>
          <button
            onClick={handleSaveSettings}
            className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
              isDark
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/5 text-slate-900 hover:bg-black/10"
            }`}
          >
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}
