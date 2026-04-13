import { WeatherIcon } from "./WeatherIcon";
import { fiveDayForecast } from "@/lib/weatherData";
import { motion } from "framer-motion";
import { Calendar, Droplets } from "lucide-react";

export function FiveDayForecast() {
  const maxHigh = Math.max(...fiveDayForecast.map(d => d.high));
  const minLow = Math.min(...fiveDayForecast.map(d => d.low));
  const range = maxHigh - minLow;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card rounded-2xl p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          5-Day Forecast
        </h2>
      </div>

      <div className="space-y-1">
        {fiveDayForecast.map((day, index) => {
          const barLeft = ((day.low - minLow) / range) * 100;
          const barWidth = ((day.high - day.low) / range) * 100;

          return (
            <div
              key={index}
              className="flex items-center gap-3 py-3 border-b border-border/30 last:border-0"
            >
              {/* Day name */}
              <div className="w-24 shrink-0">
                <span className={`text-sm font-medium ${
                  index === 0 ? "text-primary" : "text-foreground"
                }`}>
                  {day.day}
                </span>
              </div>

              {/* Icon + precipitation */}
              <div className="flex items-center gap-1.5 w-16 shrink-0">
                <WeatherIcon condition={day.conditionIcon} size={20} />
                {day.precipitation > 20 && (
                  <span className="text-xs text-blue-400 flex items-center gap-0.5">
                    <Droplets className="w-3 h-3" />
                    {day.precipitation}%
                  </span>
                )}
              </div>

              {/* Low temp */}
              <span className="text-sm text-muted-foreground w-8 text-right shrink-0">
                {day.low}°
              </span>

              {/* Temperature bar */}
              <div className="flex-1 h-1.5 bg-white/10 rounded-full relative mx-2 min-w-[80px]">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    left: `${barLeft}%`,
                    width: `${barWidth}%`,
                    background: `linear-gradient(90deg, hsl(210 100% 60%), hsl(38 100% 60%))`,
                  }}
                />
              </div>

              {/* High temp */}
              <span className="text-sm font-medium text-foreground w-8 text-right shrink-0">
                {day.high}°
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
