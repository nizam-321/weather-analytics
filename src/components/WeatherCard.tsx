import { Wind, Droplets } from 'lucide-react';
import { Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { addFavorite, removeFavorite } from '../store/weatherSlice';

interface WeatherCardProps {
  city: string;
  temp: number;
  unit: 'C' | 'F';
  condition: string;
  humidity: number;
  wind: number;
  icon: string;
}

export const WeatherCard = ({ city, temp, unit, condition, humidity, wind, icon }: WeatherCardProps) => {
    const dispatch = useDispatch();
    const favorites = useSelector((state: RootState) => state.weather.favorites);
    const isFavorite = favorites.includes(city);

const handleFavorite = () => {
  if (isFavorite) {
    dispatch(removeFavorite(city));
  } else {
    dispatch(addFavorite(city));
  }
};
  return (
    <div className="bg-white p-4 transition-all border-b border-gray-100">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{city}</h3>
          <p className="text-sm text-gray-400 capitalize">{condition}</p>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-3xl font-light text-gray-900">
            {Math.round(temp)}°{unit}
          </span>
          <img src={icon} alt={condition} className="w-10 h-10 grayscale-[0.5]" />
        </div>
      </div>

      <div className="flex gap-4 mt-3 text-[12px] text-gray-400 font-medium">
        <button onClick={handleFavorite} className="ml-2 focus:outline-none">
  <Heart 
    size={20} 
    fill={isFavorite ? "#ef4444" : "none"} 
    color={isFavorite ? "#ef4444" : "#94a3b8"} 
  />
</button>
        <div className="flex items-center gap-1">
          <Droplets size={14} strokeWidth={2.5} /> {humidity}%
        </div>
        <div className="flex items-center gap-1">
          <Wind size={14} strokeWidth={2.5} /> {wind} km/h
        </div>
      </div>
    </div>
  );
};