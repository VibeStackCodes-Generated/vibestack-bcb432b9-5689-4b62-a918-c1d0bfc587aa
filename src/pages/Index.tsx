import { CurrentConditions } from "@/components/CurrentConditions";
import { HourlyForecast } from "@/components/HourlyForecast";
import { FiveDayForecast } from "@/components/FiveDayForecast";
import { DetailsGrid } from "@/components/DetailsGrid";
import { TemperatureChart } from "@/components/TemperatureChart";
import { SunriseSunset } from "@/components/SunriseSunset";
import { CloudSun, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export default function Index() {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Weather data updated", {
        description: "Showing latest conditions for San Francisco",
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/30">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CloudSun className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold text-foreground">WeatherView</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
            className="text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            {refreshing ? "Updating..." : "Refresh"}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-4">
        {/* Top section: Current + Hourly */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <CurrentConditions />
          </div>
          <div className="lg:col-span-3 space-y-4">
            <HourlyForecast />
            <TemperatureChart />
          </div>
        </div>

        {/* 5-Day Forecast + Sun Schedule */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3">
            <FiveDayForecast />
          </div>
          <div className="lg:col-span-2">
            <SunriseSunset />
          </div>
        </div>

        {/* Details Grid */}
        <DetailsGrid />
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-4 mt-8 pt-6 border-t border-border/20">
        <p className="text-xs text-muted-foreground text-center">
          WeatherView · Data simulated for demonstration · San Francisco, CA
        </p>
      </footer>
    </div>
  );
}
