import { MapPin, ArrowUp, ArrowDown } from "lucide-react";
import { WeatherIcon } from "./WeatherIcon";
import { currentWeather } from "@/lib/weatherData";
import { motion } from "framer-motion";

export function CurrentConditions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-2xl p-6 md:p-8 text-center relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10">
        {/* Location */}
        <div className="flex items-center justify-center gap-2 mb-1">
          <MapPin className="w-4 h-4 text-primary" />
          <h1 className="text-xl md:text-2xl font-semibold text-foreground">
            {currentWeather.city}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground mb-6">{currentWeather.state}</p>

        {/* Weather Icon */}
        <div className="flex justify-center mb-4">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <WeatherIcon condition={currentWeather.conditionIcon} size={80} className="sun-glow" />
          </motion.div>
        </div>

        {/* Temperature */}
        <div className="mb-2">
          <span className="text-7xl md:text-8xl font-light text-foreground tracking-tight">
            {currentWeather.temperature}
          </span>
          <span className="text-3xl md:text-4xl font-light text-muted-foreground align-top">°F</span>
        </div>

        {/* Condition */}
        <p className="text-lg text-foreground/80 font-medium mb-3">
          {currentWeather.condition}
        </p>

        {/* High / Low */}
        <div className="flex items-center justify-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <ArrowUp className="w-4 h-4 text-orange-400" />
            <span className="text-foreground font-medium">{currentWeather.high}°</span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowDown className="w-4 h-4 text-blue-400" />
            <span className="text-foreground font-medium">{currentWeather.low}°</span>
          </div>
        </div>

        {/* Last updated */}
        <p className="text-xs text-muted-foreground mt-4">
          Updated at {currentWeather.lastUpdated}
        </p>
      </div>
    </motion.div>
  );
}
