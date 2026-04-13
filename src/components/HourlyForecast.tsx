import { WeatherIcon } from "./WeatherIcon";
import { hourlyForecast } from "@/lib/weatherData";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export function HourlyForecast() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="glass-card rounded-2xl p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Hourly Forecast
        </h2>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {hourlyForecast.map((hour, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-2 min-w-[60px] py-3 px-2 rounded-xl transition-colors ${
              index === 0 ? "bg-primary/15 ring-1 ring-primary/30" : "hover:bg-white/5"
            }`}
          >
            <span className={`text-xs font-medium ${
              index === 0 ? "text-primary" : "text-muted-foreground"
            }`}>
              {hour.time}
            </span>
            <WeatherIcon condition={hour.conditionIcon} size={22} />
            <span className="text-sm font-semibold text-foreground">
              {hour.temp}°
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
