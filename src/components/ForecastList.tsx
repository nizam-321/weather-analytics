import { useSelector } from 'react-redux';
import type { RootState } from '../store';

interface ForecastListProps {
  cityName: string;
}

export const ForecastList = ({ cityName }: ForecastListProps) => {
  const { data, unit } = useSelector((state: RootState) => state.weather);

  const cityWeather = data[cityName];
  if (!cityWeather) return null;

  const forecastDays = cityWeather.forecast.forecastday;

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          7-Day Forecast
        </h3>
      </div>

      <div className="divide-y divide-gray-100">
        {forecastDays.map((day: any) => {
          const maxTemp = unit === 'C' ? day.day.maxtemp_c : day.day.maxtemp_f;
          const minTemp = unit === 'C' ? day.day.mintemp_c : day.day.mintemp_f;

          return (
            <div
              key={day.date}
              className="flex items-center justify-between py-4 group transition-all"
            >
              <div className="w-20">
                <p className="text-sm font-medium text-gray-900">
                  {new Date(day.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                  })}
                </p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                  {new Date(day.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="flex items-center gap-4 flex-1 justify-center">
                <img
                  src={day.day.condition.icon}
                  alt={day.day.condition.text}
                  className="w-10 h-10 opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="text-xs text-gray-400 font-medium hidden md:block w-24 text-center">
                  {day.day.condition.text}
                </span>
              </div>

              <div className="flex items-center gap-4 w-20 justify-end">
                <span className="text-sm font-bold text-gray-900">
                  {Math.round(maxTemp)}°
                </span>
                <span className="text-sm font-light text-gray-400">
                  {Math.round(minTemp)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};