import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import axios from 'axios';

import type { AppDispatch } from '../store';
import { fetchWeatherByCity, addFavorite } from '../store/weatherSlice';
import { useDebounce } from '../hooks/useDebounce';
import type { RootState } from '../store';

type Suggestion = { name: string; region?: string; country?: string; lat?: number; lon?: number };

export const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [noResults, setNoResults] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 400);

  const dispatch = useDispatch<AppDispatch>();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      const q = debouncedSearch.trim();
      if (q.length < 2) {
        setSuggestions([]);
        return;
      }

      try {
        const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
        const res = await axios.get(
          `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${encodeURIComponent(q)}`
        );
        const list = Array.isArray(res.data) ? res.data.slice(0, 8) : [];
        setSuggestions(list);
        setNoResults(list.length === 0);
        setOpen(list.length > 0);
      } catch (error) {
        console.error('search suggestions error', error);
        setSuggestions([]);
        setNoResults(true);
        setOpen(false);
      }
    };

    fetchSuggestions();
  }, [debouncedSearch]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const onSelect = (name: string) => {
    setSearchTerm('');
    setOpen(false);
    setSuggestions([]);
    dispatch(fetchWeatherByCity(name));
  };

  const favorites = useSelector((state: RootState) => state.weather.favorites);

  const handleAddFavorite = (city: string) => {
    if (!favorites.includes(city)) {
      dispatch(addFavorite(city));
    }
  };

  return (
    <div className="relative w-full mb-4" ref={ref}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={18} className="text-gray-400" />
      </div>

      <input
        type="text"
        placeholder="Search city..."
        value={searchTerm}
        onFocus={() => { if (suggestions.length) setOpen(true); }}
        onChange={(e) => { setSearchTerm(e.target.value); }}
        className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl text-gray-900 placeholder-gray-400 focus:ring-1 focus:ring-gray-200 outline-none text-sm"
      />

      {open && suggestions.length > 0 && (
        <ul className="absolute z-50 left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-md overflow-hidden">
          {suggestions.map((s) => (
            <li
              key={`${s.name}-${s.country}`}
              onClick={() => {
                onSelect(s.name);
                handleAddFavorite(s.name);
              }}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
            >
              <div>
                <div className="font-medium text-sm text-gray-800">{s.name}</div>
                <div className="text-xs text-gray-400">{s.region || s.country}</div>
              </div>
              <div className="text-xs text-gray-400">{s.lat && s.lon ? '' : ''}</div>
            </li>
          ))}
        </ul>
      )}

      {open && noResults && (
        <div className="absolute left-0 right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-md p-3 text-sm text-gray-500">
          No cities found for "{debouncedSearch.trim()}"
        </div>
      )}

    </div>
  );
};
