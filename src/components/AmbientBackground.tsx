import { getBackgroundGradient } from "../utils/backgroundUtils";
import type { TimeOfDay, WeatherCondition } from "../utils/backgroundUtils";

interface AmbientBackgroundProps {
  timeOfDay: TimeOfDay;
  weather: WeatherCondition;
}

export function AmbientBackground({
  timeOfDay,
  weather,
}: AmbientBackgroundProps) {
  const gradient = getBackgroundGradient(timeOfDay, weather);

  return (
    <div
      className="fixed inset-0 -z-10 transition-all duration-[3000ms] ease-in-out"
      style={{ background: gradient }}
    />
  );
}
