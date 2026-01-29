import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const ForecastList = () => {
  const { data, unit } = useSelector((state: RootState) => state.weather);

  if (!data) return null;

  return (
    <div className="mt-8">
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">
        7-Day Forecast
      </h3>
      <div className="space-y-3">
        {data.forecast.forecastday.map((day) => (
          <div key={day.date} className="flex items-center justify-between bg-gray-50/50 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
            <div className="w-24">
              <p className="font-medium text-gray-900">
                {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
              </p>
              <p className="text-xs text-gray-400">{day.date}</p>
            </div>
            
            <div className="flex items-center gap-3">
              <img src={day.day.condition.icon} alt="weather" className="w-10 h-10" />
              <span className="text-sm text-gray-600 w-32 hidden sm:block">
                {day.day.condition.text}
              </span>
            </div>

            <div className="text-right">
              <p className="font-bold text-gray-900">
                {unit === 'C' ? `${Math.round(day.day.maxtemp_c)}°` : `${Math.round(day.day.maxtemp_c * 1.8 + 32)}°`}
              </p>
              <p className="text-xs text-gray-400">
                {unit === 'C' ? `${Math.round(day.day.mintemp_c)}°` : `${Math.round(day.day.mintemp_c * 1.8 + 32)}°`}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};