import { Sun, Cloud, CloudRain, CloudSun, Moon, CloudMoon, CloudDrizzle, CloudSnow, CloudLightning, Wind } from "lucide-react";

interface WeatherIconProps {
  condition: string;
  size?: number;
  className?: string;
}

export function WeatherIcon({ condition, size = 24, className = "" }: WeatherIconProps) {
  const iconProps = { size, className };

  switch (condition) {
    case "sunny":
      return <Sun {...iconProps} className={`text-amber-400 ${className}`} />;
    case "partly-cloudy":
      return <CloudSun {...iconProps} className={`text-amber-300 ${className}`} />;
    case "cloudy":
      return <Cloud {...iconProps} className={`text-slate-300 ${className}`} />;
    case "rainy":
      return <CloudRain {...iconProps} className={`text-blue-400 ${className}`} />;
    case "drizzle":
      return <CloudDrizzle {...iconProps} className={`text-blue-300 ${className}`} />;
    case "snow":
      return <CloudSnow {...iconProps} className={`text-sky-200 ${className}`} />;
    case "thunderstorm":
      return <CloudLightning {...iconProps} className={`text-yellow-400 ${className}`} />;
    case "clear-night":
      return <Moon {...iconProps} className={`text-indigo-300 ${className}`} />;
    case "cloudy-night":
      return <CloudMoon {...iconProps} className={`text-slate-400 ${className}`} />;
    case "windy":
      return <Wind {...iconProps} className={`text-teal-300 ${className}`} />;
    default:
      return <Sun {...iconProps} className={`text-amber-400 ${className}`} />;
  }
}
