import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react';
import type { RootState } from '../store';
import { WeatherChart } from '../components/WeatherChart';
import { ForecastList } from '../components/ForecastList';

export const CityDetailPage = () => {
  const { cityName } = useParams<{ cityName: string }>();
  const { data, unit } = useSelector((state: RootState) => state.weather);

  if (!cityName) return null;
  const cityWeather = data[cityName];

  if (!cityWeather) {
    return (
      <div className="flex h-[50vh] items-center justify-center text-gray-400 font-light">
        Loading weather details...
      </div>
    );
  }

  const { location, current } = cityWeather;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-12 animate-fade-in">

      <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs font-medium tracking-wide uppercase">Dashboard</span>
      </Link>


      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-light text-gray-900 tracking-tight">
            {location.name}<span className="text-gray-300 font-extralight">, {location.country}</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1 tracking-wide">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <span className="text-6xl font-extralight text-gray-900">
              {Math.round(unit === 'C' ? current.temp_c : current.temp_f)}°{unit}
            </span>
            <p className="text-xs font-medium text-blue-400 uppercase tracking-widest mt-1">
              {current.condition.text}
            </p>
          </div>
          <img src={current.condition.icon} alt="icon" className="w-20 h-20 opacity-90" />
        </div>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-4 border-y border-gray-100 py-8 gap-8">
        <MinimalStat label="Humidity" value={`${current.humidity}%`} />
        <MinimalStat label="Wind" value={`${current.wind_kph} km/h`} />
        <MinimalStat label="Pressure" value={`${current.pressure_mb} hPa`} />
        <MinimalStat label="UV Index" value={current.uv} />
      </div>

      <div className="space-y-6 pt-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Temperature History</h3>
        <div className="bg-gray-50/50 p-6 rounded-3xl border border-gray-50">
          <WeatherChart cityName={cityName} />
        </div>
      </div>

      <div className="space-y-6 pt-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest">7-Day Forecast</h3>
        <ForecastList cityName={cityName} />
      </div>
    </div>
  );
};

const MinimalStat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="text-center md:text-left">
    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-tighter mb-1">{label}</p>
    <p className="text-xl font-light text-gray-700">{value}</p>
  </div>
);