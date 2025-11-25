import { useState, useEffect, useRef } from "react";

export interface PomodoroSettings {
  focusTime: number; // in minutes
  breakTime: number; // in minutes
}

const DEFAULT_SETTINGS: PomodoroSettings = {
  focusTime: 25,
  breakTime: 5,
};

type TimerMode = "focus" | "break";
type TimerState = "idle" | "running" | "paused";

export function usePomodoro() {
  const [settings, setSettings] = useState<PomodoroSettings>(() => {
    try {
      const stored = localStorage.getItem("zen_pomodoro_settings");
      return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [mode, setMode] = useState<TimerMode>("focus");
  const [state, setState] = useState<TimerState>("idle");
  const [timeLeft, setTimeLeft] = useState(() => settings.focusTime * 60);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    localStorage.setItem("zen_pomodoro_settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (state === "running") {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state]);

  const handleTimerComplete = () => {
    setState("idle");

    // Play notification sound (browser notification)
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("Pomodoro Timer", {
        body:
          mode === "focus"
            ? "Focus time complete! Take a break."
            : "Break time over! Ready to focus?",
      });
    }

    // Switch mode
    const nextMode = mode === "focus" ? "break" : "focus";
    setMode(nextMode);
    setTimeLeft(
      nextMode === "focus" ? settings.focusTime * 60 : settings.breakTime * 60
    );
  };

  const start = () => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
    setState("running");
  };

  const pause = () => {
    setState("paused");
  };

  const reset = () => {
    setState("idle");
    setMode("focus");
    setTimeLeft(settings.focusTime * 60);
  };

  const updateSettings = (newSettings: PomodoroSettings) => {
    setSettings(newSettings);
    if (state === "idle") {
      setTimeLeft(
        mode === "focus"
          ? newSettings.focusTime * 60
          : newSettings.breakTime * 60
      );
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return {
    settings,
    mode,
    state,
    timeLeft,
    formattedTime: formatTime(timeLeft),
    start,
    pause,
    reset,
    updateSettings,
  };
}
