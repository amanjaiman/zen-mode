import { useState, useEffect } from "react";
import { AmbientBackground } from "./components/AmbientBackground";
import { WeatherEffects } from "./components/WeatherEffects";
import { TimeWeather } from "./components/TimeWeather";
import { Priorities } from "./components/Priorities";
import { MindfulInterruption } from "./components/MindfulInterruption";
import { Pomodoro } from "./components/Pomodoro";
import { YouTubePlayer } from "./components/YouTubePlayer";
import { QuickNotes } from "./components/QuickNotes";
import { useTime } from "./hooks/useTime";
import { useWeather } from "./hooks/useWeather";
import { getTimeOfDay, mapWeatherCondition } from "./utils/backgroundUtils";
import { Dock, DockItem } from "./components/Dock";
import { GlassPanel } from "./components/ui/GlassPanel";
import { Timer, ListTodo, StickyNote, Youtube } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ActivePanel = "pomodoro" | "notes" | "music" | null;

function App() {
  const currentTime = useTime();
  const { weather } = useWeather();
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [showTasks, setShowTasks] = useState(false);

  // Load task visibility from local storage on mount
  useEffect(() => {
    const savedShowTasks = localStorage.getItem("zen_show_tasks");
    if (savedShowTasks !== null) {
      setShowTasks(JSON.parse(savedShowTasks));
    }
  }, []);

  // Save task visibility to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("zen_show_tasks", JSON.stringify(showTasks));
  }, [showTasks]);

  const timeOfDay = getTimeOfDay(currentTime.getHours());
  const weatherCondition = weather
    ? mapWeatherCondition(weather.main)
    : "clear";

  const isDark = timeOfDay === "night";

  const togglePanel = (panel: ActivePanel) => {
    setActivePanel(activePanel === panel ? null : panel);
  };

  return (
    <>
      <AmbientBackground timeOfDay={timeOfDay} weather={weatherCondition} />
      <WeatherEffects
        weatherCondition={weatherCondition}
        timeOfDay={timeOfDay}
      />

      {/* Background Interruptions (Toasts) */}
      <MindfulInterruption isDark={isDark} />

      <div className="relative z-10 min-h-screen overflow-hidden font-sans">
        {/* Main Center Content - Time & Weather & Priorities */}
        <div
          className={`transition-all duration-700 ease-in-out flex flex-col items-center justify-center min-h-screen pb-32
          ${
            activePanel
              ? "scale-95 opacity-50 blur-[2px]"
              : "scale-100 opacity-100"
          }
        `}
        >
          {/* Wrapper to hold relative content */}
          <div className="relative flex flex-col items-center">
            <TimeWeather isDark={isDark} />

            {/* Absolute positioned tasks to avoid shifting TimeWeather */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-[400px]">
              <AnimatePresence>
                {showTasks && (
                  <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Priorities isDark={isDark} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Dock */}
        <Dock isDark={isDark}>
          <DockItem
            icon={<Timer />}
            label="Focus"
            isActive={activePanel === "pomodoro"}
            onClick={() => togglePanel("pomodoro")}
            isDark={isDark}
          />
          <DockItem
            icon={<ListTodo />}
            label="Tasks"
            isActive={showTasks}
            onClick={() => setShowTasks(!showTasks)}
            isDark={isDark}
          />
          <DockItem
            icon={<StickyNote />}
            label="Notes"
            isActive={activePanel === "notes"}
            onClick={() => togglePanel("notes")}
            isDark={isDark}
          />
          <DockItem
            icon={<Youtube />}
            label="Music"
            isActive={activePanel === "music"}
            onClick={() => togglePanel("music")}
            isDark={isDark}
          />
        </Dock>

        {/* Panels */}
        <GlassPanel
          isOpen={activePanel === "pomodoro"}
          onClose={() => setActivePanel(null)}
          title="Focus Timer"
          isDark={isDark}
          className="bottom-32 left-1/2 -translate-x-1/2 w-[360px]"
        >
          <Pomodoro isDark={isDark} />
        </GlassPanel>

        <GlassPanel
          isOpen={activePanel === "notes"}
          onClose={() => setActivePanel(null)}
          title="Quick Notes"
          isDark={isDark}
          className="bottom-32 left-1/2 -translate-x-1/2 w-[350px] h-[450px]"
        >
          <QuickNotes isDark={isDark} />
        </GlassPanel>

        <GlassPanel
          isOpen={activePanel === "music"}
          onClose={() => setActivePanel(null)}
          title="Lo-Fi Player"
          isDark={isDark}
          className="bottom-32 left-1/2 -translate-x-1/2 w-[400px]"
        >
          <YouTubePlayer isDark={isDark} />
        </GlassPanel>
      </div>
    </>
  );
}

export default App;
