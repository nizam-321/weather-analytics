import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../store';
import { fetchWeather } from '../store/weatherSlice';
import { useDebounce } from '../hooks/useDebounce';
import { Search } from 'lucide-react';

export const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 800);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (debouncedSearch.trim()) {
      dispatch(fetchWeather(debouncedSearch));
    }
  }, [debouncedSearch, dispatch]);

  return (
    <div className="relative w-full mb-8">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search size={18} className="text-gray-400" />
      </div>
      <input
        type="text"
        placeholder="Search city..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl text-gray-900 placeholder-gray-400 focus:ring-1 focus:ring-gray-200 transition-all outline-none text-sm"
      />
    </div>
  );
};