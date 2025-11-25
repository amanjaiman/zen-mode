import { useTime } from "../hooks/useTime";
import { useWeather } from "../hooks/useWeather";
import { WeatherIcon } from "./WeatherIcon";

interface TimeWeatherProps {
  isDark: boolean;
}

export function TimeWeather({ isDark }: TimeWeatherProps) {
  const currentTime = useTime();
  const { weather, loading } = useWeather();

  const timeString = currentTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const dateString = currentTime.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const textColorClass = isDark ? "text-white" : "text-slate-800";
  const secondaryTextColorClass = isDark ? "text-white/60" : "text-slate-500";

  return (
    <div className="flex flex-col items-center select-none">
      {/* Date */}
      <div
        className={`text-xl font-light tracking-widest uppercase mb-2 opacity-80 ${textColorClass}`}
      >
        {dateString}
      </div>

      {/* Time */}
      <div
        className={`text-[10rem] leading-none font-thin tracking-tighter tabular-nums -ml-4 ${textColorClass}`}
        style={{
          textShadow: isDark ? "0 0 40px rgba(255,255,255,0.1)" : "none",
        }}
      >
        {timeString.replace(/AM|PM/, "")}
      </div>

      {/* Weather */}
      <div
        className={`mt-4 flex items-center gap-3 px-6 py-2 rounded-full backdrop-blur-md transition-colors ${
          isDark
            ? "bg-white/5 hover:bg-white/10"
            : "bg-black/5 hover:bg-black/10"
        }`}
      >
        {loading ? (
          <span
            className={`text-sm tracking-widest ${secondaryTextColorClass}`}
          >
            Loading...
          </span>
        ) : weather ? (
          <>
            <WeatherIcon
              condition={weather.condition}
              isDark={isDark}
              size={24}
            />
            <span className={`text-xl font-light ${textColorClass}`}>
              {Math.round(weather.temp)}°
            </span>
            <span
              className={`text-sm font-light uppercase tracking-wider ${secondaryTextColorClass}`}
            >
              {weather.location}
            </span>
          </>
        ) : (
          <span
            className={`text-sm tracking-widest ${secondaryTextColorClass}`}
          >
            Weather Unavailable
          </span>
        )}
      </div>
    </div>
  );
}
