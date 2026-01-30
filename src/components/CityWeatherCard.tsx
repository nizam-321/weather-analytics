import { Heart, Droplets, Wind } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { addFavorite, removeFavorite } from '../store/weatherSlice';
import { useNavigate } from 'react-router-dom';

interface CityWeatherCardProps {
  cityName: string;
}

export const CityWeatherCard = ({ cityName }: CityWeatherCardProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, unit, favorites } = useSelector(
    (state: RootState) => state.weather
  );

  const cityWeather = data[cityName];
  const isFavorite = favorites.includes(cityName);

  if (!cityWeather) {
    return (
      <div className="h-32 bg-gray-50/50 animate-pulse rounded-2xl" />
    );
  }

  const {
    current: { temp_c, temp_f, condition, humidity, wind_kph },
    location,
  } = cityWeather;

  const temperature = unit === 'C' ? temp_c : temp_f;

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(cityName));
    } else {
      dispatch(addFavorite(cityName));
    }
  };

  return (
    <div 
      className="group py-6 px-2 border-b border-gray-100 hover:bg-gray-50/50 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full"
      onClick={() => navigate(`/weather/${cityName}`)}
    >

      <div className="flex justify-between items-start">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-gray-600 uppercase tracking-widest">
            {location.name}
          </h3>
          <p className="text-xl font-light text-gray-900 tracking-tight">
            {condition.text}
          </p>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); toggleFavorite(); }} 
          className="p-1.5 transition-transform active:scale-90"
        >
          <Heart
            size={16}
            className={`transition-colors duration-300 ${
              isFavorite ? 'text-red-500 fill-red-500' : 'text-gray-200 hover:text-gray-400'
            }`}
          />
        </button>
      </div>


      <div className="flex items-center gap-4 mt-6">
        <span className="text-5xl font-extralight text-gray-900 tracking-tighter">
          {Math.round(temperature)}°{unit}
        </span>
        <img
          src={condition.icon}
          alt="weather"
          className="w-12 h-12 grayscale-[0.2] group-hover:grayscale-0 transition-all"
        />
      </div>

      <div className="flex gap-4 mt-6">
        <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
          <Droplets size={12} strokeWidth={2} /> {humidity}%
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
          <Wind size={12} strokeWidth={2} /> {wind_kph} <span className="opacity-70 font-semibold">km/h</span>
        </div>
      </div>
    </div>
  );
};