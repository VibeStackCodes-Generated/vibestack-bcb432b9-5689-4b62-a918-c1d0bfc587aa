import { motion } from "framer-motion";
import { Sunrise, Sunset } from "lucide-react";
import { currentWeather } from "@/lib/weatherData";

export function SunriseSunset() {
  const sunriseMinutes = 6 * 60 + 42;
  const sunsetMinutes = 19 * 60 + 58;
  const nowMinutes = 14 * 60 + 45;
  const dayLength = sunsetMinutes - sunriseMinutes;
  const elapsed = Math.max(0, Math.min(dayLength, nowMinutes - sunriseMinutes));
  const progress = (elapsed / dayLength) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className="glass-card rounded-2xl p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Sunrise className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Sun Schedule
        </h2>
      </div>

      {/* Sun arc */}
      <div className="relative h-24 mb-4">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          {/* Arc background */}
          <path
            d="M 10 90 Q 100 -10 190 90"
            fill="none"
            stroke="hsl(215, 20%, 25%)"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {/* Arc progress */}
          <path
            d="M 10 90 Q 100 -10 190 90"
            fill="none"
            stroke="hsl(38, 100%, 60%)"
            strokeWidth="2.5"
            strokeDasharray={`${progress * 2.8} 1000`}
          />
          {/* Sun position */}
          <circle
            cx={10 + (progress / 100) * 180}
            cy={90 - Math.sin((progress / 100) * Math.PI) * 95}
            r="6"
            fill="hsl(38, 100%, 60%)"
            className="drop-shadow-lg"
          />
          <circle
            cx={10 + (progress / 100) * 180}
            cy={90 - Math.sin((progress / 100) * Math.PI) * 95}
            r="10"
            fill="hsl(38, 100%, 60%)"
            opacity="0.2"
          />
          {/* Horizon line */}
          <line x1="5" y1="90" x2="195" y2="90" stroke="hsl(215, 20%, 30%)" strokeWidth="1" />
        </svg>
      </div>

      {/* Times */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sunrise className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-xs text-muted-foreground">Sunrise</p>
            <p className="text-sm font-semibold text-foreground">{currentWeather.sunrise}</p>
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground">Daylight</p>
          <p className="text-sm font-semibold text-amber-400">13h 16m</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Sunset</p>
            <p className="text-sm font-semibold text-foreground">{currentWeather.sunset}</p>
          </div>
          <Sunset className="w-5 h-5 text-orange-500" />
        </div>
      </div>
    </motion.div>
  );
}
