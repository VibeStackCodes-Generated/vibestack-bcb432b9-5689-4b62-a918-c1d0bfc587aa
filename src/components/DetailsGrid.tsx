import { currentWeather } from "@/lib/weatherData";
import { motion } from "framer-motion";
import {
  Droplets,
  Wind,
  Sun,
  Eye,
  Gauge,
  Thermometer,
  Sunrise,
  Sunset,
} from "lucide-react";

interface DetailCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtitle?: string;
  index: number;
}

function DetailCard({ icon, label, value, subtitle, index }: DetailCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
      className="glass-card rounded-xl p-4 hover:bg-white/5 transition-colors group"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="text-muted-foreground group-hover:text-primary transition-colors">
          {icon}
        </div>
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
      </div>
      <p className="text-2xl font-semibold text-foreground">{value}</p>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
      )}
    </motion.div>
  );
}

export function DetailsGrid() {
  const details = [
    {
      icon: <Droplets className="w-4 h-4" />,
      label: "Humidity",
      value: `${currentWeather.humidity}%`,
      subtitle: `Dew point: ${currentWeather.dewPoint}°F`,
    },
    {
      icon: <Wind className="w-4 h-4" />,
      label: "Wind",
      value: `${currentWeather.windSpeed} mph`,
      subtitle: `Direction: ${currentWeather.windDirection}`,
    },
    {
      icon: <Sun className="w-4 h-4" />,
      label: "UV Index",
      value: `${currentWeather.uvIndex}`,
      subtitle: currentWeather.uvLevel,
    },
    {
      icon: <Eye className="w-4 h-4" />,
      label: "Visibility",
      value: `${currentWeather.visibility} mi`,
      subtitle: "Clear conditions",
    },
    {
      icon: <Gauge className="w-4 h-4" />,
      label: "Pressure",
      value: `${currentWeather.pressure} inHg`,
      subtitle: "Steady",
    },
    {
      icon: <Thermometer className="w-4 h-4" />,
      label: "Feels Like",
      value: `${currentWeather.feelsLike}°F`,
      subtitle: "Wind makes it feel cooler",
    },
    {
      icon: <Sunrise className="w-4 h-4" />,
      label: "Sunrise",
      value: currentWeather.sunrise,
      subtitle: "Golden hour at 7:10 AM",
    },
    {
      icon: <Sunset className="w-4 h-4" />,
      label: "Sunset",
      value: currentWeather.sunset,
      subtitle: "Golden hour at 7:30 PM",
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-2 mb-4 px-1">
        <Gauge className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Weather Details
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {details.map((detail, index) => (
          <DetailCard key={detail.label} {...detail} index={index} />
        ))}
      </div>
    </div>
  );
}
