import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const WeatherChart = React.memo(() => {
  const { data, unit } = useSelector((state: RootState) => state.weather);

  if (!data) return null;

  const formatTime = (timeStr: string) => {
  const [hourStr, minute] = timeStr.split(':');
  const hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${ampm}`;
};


  const chartData = data.forecast.forecastday[0].hour
    .filter((_: any, i: number) => i % 3 === 0)
    .map((hour: any) => ({
      time: formatTime(hour.time.split(' ')[1]),
      temp: unit === 'C' ? hour.temp_c : hour.temp_f,
    }));

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 mt-6 shadow-sm  focus:outline-none">
      <div className="mb-6">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          24-Hour Temperature Trend
        </h3>
      </div>
       
      <div className="h-[250px] w-full focus:outline-none ">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="time" 
              axisLine={false} 
              tickLine={false} 
              tick={{fontSize: 12, fill: '#94a3b8'}}
              dy={10}
            />
            <YAxis 
              hide={true}
              domain={['auto', 'auto']} 
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
            />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorTemp)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
});

WeatherChart.displayName = 'WeatherChart';