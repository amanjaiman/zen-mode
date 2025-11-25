export type TimeOfDay = "dawn" | "morning" | "afternoon" | "evening" | "night";
export type WeatherCondition =
  | "clear"
  | "clouds"
  | "rain"
  | "snow"
  | "mist"
  | "thunderstorm";

export interface BackgroundConfig {
  timeOfDay: TimeOfDay;
  weather: WeatherCondition;
  gradient: string;
}

export function getTimeOfDay(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 8) return "dawn";
  if (hour >= 8 && hour < 12) return "morning";
  if (hour >= 12 && hour < 17) return "afternoon";
  if (hour >= 17 && hour < 20) return "evening";
  return "night";
}

export function getBackgroundGradient(
  timeOfDay: TimeOfDay,
  weather: WeatherCondition
): string {
  const gradients: Record<TimeOfDay, Record<WeatherCondition, string>> = {
    dawn: {
      clear:
        "linear-gradient(180deg, #FFD4E5 0%, #FFC4D4 25%, #FFB5C5 50%, #FFD4DB 100%)",
      clouds:
        "linear-gradient(180deg, #E0C5D0 0%, #D0B5C0 25%, #C0A5B0 50%, #D0B5C0 100%)",
      rain: "linear-gradient(180deg, #C0CCDB 0%, #B0BCC8 25%, #A0ACB5 50%, #B0BCC8 100%)",
      snow: "linear-gradient(180deg, #E5E5F0 0%, #D8D8E5 25%, #CBCBDA 50%, #D8D8E5 100%)",
      mist: "linear-gradient(180deg, #D8D8E0 0%, #CBCBD3 25%, #BEBEC6 50%, #CBCBD3 100%)",
      thunderstorm:
        "linear-gradient(180deg, #B5B5C8 0%, #A0A0B3 25%, #8B8B9E 50%, #A0A0B3 100%)",
    },
    morning: {
      clear:
        "linear-gradient(180deg, #FFE0B8 0%, #FFD8A0 25%, #FFE8C0 50%, #FFF5E0 100%)",
      clouds:
        "linear-gradient(180deg, #D8D5C8 0%, #CDC8B8 25%, #C2BDA8 50%, #CDC8B8 100%)",
      rain: "linear-gradient(180deg, #C5D0DB 0%, #B5C0CB 25%, #A5B0BB 50%, #B5C0CB 100%)",
      snow: "linear-gradient(180deg, #E8E8F5 0%, #DCDCE8 25%, #D0D0DB 50%, #DCDCE8 100%)",
      mist: "linear-gradient(180deg, #D8D8E0 0%, #CBCBD3 25%, #BEBEC6 50%, #CBCBD3 100%)",
      thunderstorm:
        "linear-gradient(180deg, #B5BCC8 0%, #A5ACB5 25%, #959CA5 50%, #A5ACB5 100%)",
    },
    afternoon: {
      clear:
        "linear-gradient(180deg, #B8D8FF 0%, #D0E8FF 25%, #E5F3FF 50%, #F5F9FF 100%)",
      clouds:
        "linear-gradient(180deg, #D0D8E0 0%, #C5CBD3 25%, #BABEC6 50%, #C5CBD3 100%)",
      rain: "linear-gradient(180deg, #C0CCD8 0%, #B0BCCB 25%, #A0ACB8 50%, #B0BCCB 100%)",
      snow: "linear-gradient(180deg, #E0E8F5 0%, #D3DBE8 25%, #C6CEDB 50%, #D3DBE8 100%)",
      mist: "linear-gradient(180deg, #D5DBE3 0%, #C8CED6 25%, #BBC1C9 50%, #C8CED6 100%)",
      thunderstorm:
        "linear-gradient(180deg, #A8B5C5 0%, #98A5B5 25%, #8895A5 50%, #98A5B5 100%)",
    },
    evening: {
      clear:
        "linear-gradient(180deg, #FFC4A0 0%, #FFB890 25%, #FFAC80 50%, #FFC4A0 100%)",
      clouds:
        "linear-gradient(180deg, #C8C0B5 0%, #BCB4A9 25%, #B0A89D 50%, #BCB4A9 100%)",
      rain: "linear-gradient(180deg, #B5C0CB 0%, #A5B0BB 25%, #95A0AB 50%, #A5B0BB 100%)",
      snow: "linear-gradient(180deg, #D8E0EA 0%, #CDD5DF 25%, #C2CAD4 50%, #CDD5DF 100%)",
      mist: "linear-gradient(180deg, #C8CCD3 0%, #BBBFC6 25%, #AEB2B9 50%, #BBBFC6 100%)",
      thunderstorm:
        "linear-gradient(180deg, #98A5B0 0%, #8895A0 25%, #788590 50%, #8895A0 100%)",
    },
    night: {
      clear:
        "linear-gradient(180deg, #0F1729 0%, #1A2332 25%, #1F2B3D 50%, #1A2332 100%)",
      clouds:
        "linear-gradient(180deg, #1A1D2E 0%, #252837 25%, #2A2D40 50%, #252837 100%)",
      rain: "linear-gradient(180deg, #0D1824 0%, #172330 25%, #1C2838 50%, #172330 100%)",
      snow: "linear-gradient(180deg, #1C1F2F 0%, #272A3A 25%, #2C2F40 50%, #272A3A 100%)",
      mist: "linear-gradient(180deg, #16192A 0%, #21242F 25%, #262932 50%, #21242F 100%)",
      thunderstorm:
        "linear-gradient(180deg, #0A0D1A 0%, #151825 25%, #1A1D2D 50%, #151825 100%)",
    },
  };

  return gradients[timeOfDay][weather];
}

export function mapWeatherCondition(weatherMain: string): WeatherCondition {
  const normalized = weatherMain.toLowerCase();

  if (normalized.includes("clear")) return "clear";
  if (normalized.includes("cloud")) return "clouds";
  if (normalized.includes("rain") || normalized.includes("drizzle"))
    return "rain";
  if (normalized.includes("snow")) return "snow";
  if (
    normalized.includes("mist") ||
    normalized.includes("fog") ||
    normalized.includes("haze")
  )
    return "mist";
  if (normalized.includes("thunder")) return "thunderstorm";

  return "clear";
}
