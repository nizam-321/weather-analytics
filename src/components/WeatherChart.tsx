import { memo, useMemo, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

interface WeatherChartProps {
  cityName: string;
}

export const WeatherChart = memo(({ cityName }: WeatherChartProps) => {
  const { data, unit } = useSelector((state: RootState) => state.weather);
  const cityWeather = data[cityName];
  const [metric, setMetric] = useState<'temp' | 'precip' | 'wind'>('temp');

  const chartData = useMemo(() => {
    if (!cityWeather) return [];

    return cityWeather.forecast.forecastday[0].hour
      .filter((_: any, index: number) => index % 3 === 0) 
      .map((hour: any) => {
        const time = hour.time.split(' ')[1];
        const hourNum = Number(time.split(':')[0]);
        const displayHour = hourNum % 12 || 12;
        const ampm = hourNum >= 12 ? 'PM' : 'AM';

        return {
          time: `${displayHour}${ampm}`,
          temp: unit === 'C' ? hour.temp_c : hour.temp_f,
          precip: hour.precip_mm ?? 0,
          wind: hour.wind_kph ?? 0,
        };
      });
  }, [cityWeather, unit]);

  if (!cityWeather) return null;

  const activeConfig = {
    temp: { color: '#3b82f6', label: 'Temperature' },
    precip: { color: '#06b6d4', label: 'Precipitation' },
    wind: { color: '#f97316', label: 'Wind Speed' }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Forecast Trend</h4>
        <div className="flex bg-gray-100/50 p-1 rounded-xl border border-gray-100">
          {(['temp', 'precip', 'wind'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`px-4 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                metric === m ? 'bg-white shadow-sm text-gray-900' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {m.toUpperCase()}
            </button>
          ))}
        </div>
      </div>


      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={activeConfig[metric].color} stopOpacity={0.15} />
                <stop offset="95%" stopColor={activeConfig[metric].color} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#f1f5f9" />
            
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }}
              dy={10}
            />
            
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#94a3b8' }}
            />

            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
                fontSize: '12px',
                fontWeight: 'bold'
              }}
              cursor={{ stroke: '#e2e8f0', strokeWidth: 1 }}
            />

            <Area
              type="monotone" 
              dataKey={metric}
              stroke={activeConfig[metric].color}
              fill="url(#chartGradient)"
              strokeWidth={2.5}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

WeatherChart.displayName = 'WeatherChart';