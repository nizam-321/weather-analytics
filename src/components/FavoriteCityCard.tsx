import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { WeatherCard } from './WeatherCard';

export const FavoriteCityCard = ({ cityName }: { cityName: string }) => {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { unit } = useSelector((state: RootState) => state.weather);

  useEffect(() => {
    const fetchMinimalWeather = async () => {
      try {
        const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
        const res = await axios.get(
          `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}&aqi=no`
        );
        setWeather(res.data);
      } catch (err) {
        console.error("Failed to fetch favorite city:", cityName);
      } finally {
        setLoading(false);
      }
    };
    fetchMinimalWeather();
  }, [cityName]);

  if (loading) return <div className="h-32 bg-gray-100 animate-pulse rounded-2xl" />;
  if (!weather) return null;

  return (
    <div className="transform hover:scale-[1.01] transition-all duration-300">
      <WeatherCard
        city={weather.location.name}
        temp={unit === "C" ? weather.current.temp_c : weather.current.temp_f}
        unit={unit}
        condition={weather.current.condition.text}
        humidity={weather.current.humidity}
        wind={weather.current.wind_kph}
        icon={weather.current.condition.icon}
      />
    </div>
  );
};