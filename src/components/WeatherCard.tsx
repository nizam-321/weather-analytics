import { Sun, Wind, Droplets } from 'lucide-react';

interface WeatherCardProps {
  city: string;
  temp: number;
  condition: string;
  humidity: number;
  wind: number;
  icon: string;
}

export const WeatherCard = ({ city, temp, condition, humidity, wind, icon }: WeatherCardProps) => {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-white">{city}</h3>
          <p className="text-gray-300 capitalize">{condition}</p>
        </div>
        <img src={icon} alt={condition} className="w-12 h-12" />
      </div>
      
      <div className="mt-4">
        <span className="text-4xl font-bold text-white">{Math.round(temp)}°C</span>
      </div>

      <div className="flex gap-4 mt-6 text-sm text-gray-300">
        <div className="flex items-center gap-1">
          <Droplets size={16} className="text-blue-400" /> {humidity}%
        </div>
        <div className="flex items-center gap-1">
          <Wind size={16} className="text-gray-400" /> {wind} km/h
        </div>
      </div>
    </div>
  );
};