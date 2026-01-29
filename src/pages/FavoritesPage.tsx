import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { FavoriteCityCard } from '../components/FavoriteCityCard';
import { ArrowLeft, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FavoritesPage = () => {
  const favorites = useSelector((state: RootState) => state.weather.favorites);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Locations</h2>
          <p className="text-sm text-gray-400">Saved cities for quick access</p>
        </div>
        <Link 
          to="/" 
          className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Search
        </Link>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart size={24} className="text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium">No favorite cities yet.</p>
          <Link to="/" className="text-blue-600 text-sm mt-2 inline-block hover:underline">
            Search and add your first city
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {favorites.map((city) => (
            <FavoriteCityCard key={city} cityName={city} />
          ))}
        </div>
      )}
    </div>
  );
};