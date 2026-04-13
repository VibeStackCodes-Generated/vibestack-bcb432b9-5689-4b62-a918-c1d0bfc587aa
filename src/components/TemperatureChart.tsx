import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { hourlyForecast } from "@/lib/weatherData";

const chartData = hourlyForecast.map(h => ({
  time: h.time,
  temp: h.temp,
}));

function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg px-3 py-2 border border-border/50">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-foreground">{payload[0].value}°F</p>
      </div>
    );
  }
  return null;
}

export function TemperatureChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="glass-card rounded-2xl p-5 md:p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 text-muted-foreground" />
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Temperature Trend
        </h2>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="hsl(210, 100%, 60%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 20%, 25%)" />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 11, fill: 'hsl(215, 15%, 55%)' }}
              axisLine={{ stroke: 'hsl(215, 20%, 25%)' }}
              tickLine={false}
            />
            <YAxis
              domain={['dataMin - 2', 'dataMax + 2']}
              tick={{ fontSize: 11, fill: 'hsl(215, 15%, 55%)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => `${val}°`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="temp"
              stroke="hsl(210, 100%, 60%)"
              strokeWidth={2}
              fill="url(#tempGradient)"
              dot={{ r: 3, fill: 'hsl(210, 100%, 60%)', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: 'hsl(210, 100%, 60%)', stroke: 'white', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
