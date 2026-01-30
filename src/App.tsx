import { Link, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';
import { toggleUnit, fetchWeatherByCity } from './store/weatherSlice';

import { CityDetailPage } from './pages/CityDetailPage';
import { CityWeatherCard } from './components/CityWeatherCard';
import { SearchBar } from './components/SearchBar';


import { useEffect } from 'react';

const DEFAULT_CITIES = ['Delhi', 'Mumbai', 'London'];

function App() {
  const dispatch = useDispatch<AppDispatch>();

  const { favorites, unit } = useSelector(
    (state: RootState) => state.weather
  );


  useEffect(() => {
    DEFAULT_CITIES.forEach((city) => {
      dispatch(fetchWeatherByCity(city));
    });
  }, [dispatch]);


  useEffect(() => {
    if (favorites && favorites.length > 0) {
      favorites.forEach((city) => dispatch(fetchWeatherByCity(city)));
    }
  }, [dispatch, favorites]);

  // Poll displayed cities every 60s to ensure data is not older than 60s.
  useEffect(() => {
    const POLL_MS = 60_000;
    const tick = () => {
      console.debug('[weather][poll] heartbeat - refreshing displayed cities (force)');
      const citiesToFetch = Array.from(new Set([...DEFAULT_CITIES, ...(favorites || [])]));
      citiesToFetch.forEach((c) => dispatch(fetchWeatherByCity({ city: c, force: true })));
    };

    // run immediately then start interval
    tick();
    const id = setInterval(tick, POLL_MS);
    return () => clearInterval(id);
  }, [dispatch, favorites]);

  return (
    <div className="min-h-screen bg-gray-50/60">

      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-gray-900">
            Weather Analytics
          </Link>

          <div className="flex items-center gap-4">

            <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
              <button
                onClick={() => unit !== 'C' && dispatch(toggleUnit())}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  unit === 'C'
                    ? 'bg-white shadow text-blue-600'
                    : 'text-gray-400'
                }`}
              >
                °C
              </button>
              <button
                onClick={() => unit !== 'F' && dispatch(toggleUnit())}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                  unit === 'F'
                    ? 'bg-white shadow text-blue-600'
                    : 'text-gray-400'
                }`}
              >
                °F
              </button>
            </div>
          </div>
        </div>
      </nav>


      <main className="max-w-5xl mx-auto px-6 py-8">
        <Routes>
          <Route
            path="/"
            element={
              <div className="space-y-8">
                <SearchBar />
                    {favorites.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {favorites.map((f) => (
                          <div key={f} className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-100 text-sm">
                            <Link
                              to={`/weather/${encodeURIComponent(f)}`}
                              className="text-gray-700 hover:underline"
                            >
                              {f}
                            </Link>
                            <button
                              onClick={() => dispatch({ type: 'weather/removeFavorite', payload: f })}
                              aria-label={`Remove ${f} from favorites`}
                              className="text-gray-400 hover:text-red-500"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {DEFAULT_CITIES.map((city) => (
                    <CityWeatherCard key={city} cityName={city} />
                  ))}

                  {favorites.map((city) => (
                    <CityWeatherCard key={city} cityName={city} />
                  ))}
                </div>
              </div>
            }
          />
          <Route path="/weather/:cityName" element={<CityDetailPage />} />

        </Routes>
      </main>
    </div>
  );
}

export default App;
