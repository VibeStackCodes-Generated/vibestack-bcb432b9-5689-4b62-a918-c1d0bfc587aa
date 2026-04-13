export interface CurrentWeather {
  city: string;
  state: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  conditionIcon: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  uvIndex: number;
  uvLevel: string;
  visibility: number;
  pressure: number;
  dewPoint: number;
  sunrise: string;
  sunset: string;
  lastUpdated: string;
}

export interface ForecastDay {
  day: string;
  date: string;
  high: number;
  low: number;
  condition: string;
  conditionIcon: string;
  precipitation: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  conditionIcon: string;
}

export const currentWeather: CurrentWeather = {
  city: "San Francisco",
  state: "California",
  temperature: 64,
  feelsLike: 61,
  condition: "Partly Cloudy",
  conditionIcon: "partly-cloudy",
  high: 68,
  low: 54,
  humidity: 72,
  windSpeed: 14,
  windDirection: "WNW",
  uvIndex: 5,
  uvLevel: "Moderate",
  visibility: 10,
  pressure: 30.12,
  dewPoint: 52,
  sunrise: "6:42 AM",
  sunset: "7:58 PM",
  lastUpdated: "2:45 PM",
};

export const fiveDayForecast: ForecastDay[] = [
  { day: "Today", date: "Apr 13", high: 68, low: 54, condition: "Partly Cloudy", conditionIcon: "partly-cloudy", precipitation: 10 },
  { day: "Tuesday", date: "Apr 14", high: 65, low: 52, condition: "Cloudy", conditionIcon: "cloudy", precipitation: 30 },
  { day: "Wednesday", date: "Apr 15", high: 62, low: 51, condition: "Light Rain", conditionIcon: "rainy", precipitation: 70 },
  { day: "Thursday", date: "Apr 16", high: 60, low: 50, condition: "Rain", conditionIcon: "rainy", precipitation: 85 },
  { day: "Friday", date: "Apr 17", high: 66, low: 53, condition: "Sunny", conditionIcon: "sunny", precipitation: 5 },
];

export const hourlyForecast: HourlyForecast[] = [
  { time: "Now", temp: 64, condition: "Partly Cloudy", conditionIcon: "partly-cloudy" },
  { time: "3 PM", temp: 66, condition: "Partly Cloudy", conditionIcon: "partly-cloudy" },
  { time: "4 PM", temp: 67, condition: "Partly Cloudy", conditionIcon: "partly-cloudy" },
  { time: "5 PM", temp: 68, condition: "Mostly Sunny", conditionIcon: "sunny" },
  { time: "6 PM", temp: 65, condition: "Clear", conditionIcon: "sunny" },
  { time: "7 PM", temp: 62, condition: "Clear", conditionIcon: "clear-night" },
  { time: "8 PM", temp: 59, condition: "Clear", conditionIcon: "clear-night" },
  { time: "9 PM", temp: 57, condition: "Partly Cloudy", conditionIcon: "cloudy-night" },
  { time: "10 PM", temp: 56, condition: "Cloudy", conditionIcon: "cloudy" },
  { time: "11 PM", temp: 55, condition: "Cloudy", conditionIcon: "cloudy" },
  { time: "12 AM", temp: 54, condition: "Cloudy", conditionIcon: "cloudy" },
  { time: "1 AM", temp: 54, condition: "Cloudy", conditionIcon: "cloudy" },
];
