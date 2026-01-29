import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Heart } from "lucide-react";
import type { AppDispatch, RootState } from "./store";
import { fetchWeather, toggleUnit } from "./store/weatherSlice";
import { WeatherCard } from "./components/WeatherCard";
import { WeatherSkeleton } from "./components/WeatherSkeleton";
import { SearchBar } from "./components/SearchBar";
import { WeatherChart } from "./components/WeatherChart";
import { ForecastList } from "./components/ForecastList";
import { FavoritesPage } from "./pages/FavoritesPage";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  const { data, status, error, unit, lastUpdated, favorites } = useSelector(
    (state: RootState) => state.weather,
  );

  const handleSmartFetch = useCallback((city: string) => {
    const CACHE_LIMIT = 60000;
    const now = Date.now();
    const isSameCity = data?.location.name.toLowerCase() === city.toLowerCase();
    const isFresh = lastUpdated && now - lastUpdated < CACHE_LIMIT;

    if (isSameCity && isFresh) return;
    dispatch(fetchWeather(city));
  }, [data, lastUpdated, dispatch]);

  useEffect(() => {
    const defaultCity = "Delhi";
    const cityToFetch = data?.location.name || defaultCity;
    handleSmartFetch(cityToFetch);
  }, [handleSmartFetch]);

  return (
    <div className="min-h-screen bg-gray-50/50">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl text-gray-900">Weather</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/favorites" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Heart 
                size={22} 
                className={location.pathname === "/favorites" ? "text-red-500 fill-red-500" : "text-gray-400"} 
              />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
              <button
                onClick={() => unit !== "C" && dispatch(toggleUnit())}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${unit === "C" ? "bg-white shadow-sm text-blue-600" : "text-gray-400"}`}
              >°C</button>
              <button
                onClick={() => unit !== "F" && dispatch(toggleUnit())}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${unit === "F" ? "bg-white shadow-sm text-blue-600" : "text-gray-400"}`}
              >°F</button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto py-8 px-6">
        <Routes>
          <Route path="/" element={
            <main className="space-y-6">
              <SearchBar />
              
              {status === "loading" && !data && <WeatherSkeleton />}
              
              {status === "failed" && (
                <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm border border-red-100">
                  {error}
                </div>
              )}

              {data && (
                <>
                  <WeatherCard
                    city={data.location.name}
                    temp={unit === "C" ? data.current.temp_c : data.current.temp_f}
                    unit={unit}
                    condition={data.current.condition.text}
                    humidity={data.current.humidity}
                    wind={data.current.wind_kph}
                    icon={data.current.condition.icon}
                  />
                  <WeatherChart />
                  <ForecastList />
                </>
              )}
            </main>
          } />

          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;