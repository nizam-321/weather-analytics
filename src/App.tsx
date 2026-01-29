import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { fetchWeather, toggleUnit } from "./store/weatherSlice";
import { WeatherCard } from "./components/WeatherCard";
import { WeatherSkeleton } from "./components/WeatherSkeleton";
import { SearchBar } from "./components/SearchBar";
import  { WeatherChart } from "./components/WeatherChart";
import { ForecastList } from "./components/ForecastList";

function App() {
  const dispatch = useDispatch<AppDispatch>();

  const { data, status, error, unit, lastUpdated } = useSelector(
    (state: RootState) => state.weather,
  );

  const handleSmartFetch = useCallback((city: string) => {
    const CACHE_LIMIT = 60000;
    const now = Date.now();

    const isSameCity = data?.location.name.toLowerCase() === city.toLowerCase();
    const isFresh = lastUpdated && now - lastUpdated < CACHE_LIMIT;

    if (isSameCity && isFresh) {
      console.log("Performance: Using cached data");
      return;
    }
    console.log("Fetching from API... ");
    dispatch(fetchWeather(city));
  }, [data, lastUpdated, dispatch]);
  const defaultCity = "Delhi";

  useEffect(() => {
    const cityToFetch = data?.location.name || defaultCity;
    handleSmartFetch(cityToFetch);

    const interval = setInterval(() => {
      handleSmartFetch(cityToFetch);
    }, 60000);

    return () => clearInterval(interval);
  }, [handleSmartFetch, data?.location.name]);

  return (
    <div className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-end mb-12 border-b border-gray-100 pb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
              Weather
            </h1>
            <p className="text-sm text-gray-400">Analytics Dashboard</p>
          </div>

          <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-100">
            <button
              onClick={() => unit !== "C" && dispatch(toggleUnit())}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                unit === "C"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => unit !== "F" && dispatch(toggleUnit())}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${
                unit === "F"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              °F
            </button>
          </div>
        </header>

        <main>
          <div className="mb-6">
            <SearchBar />
          </div>

          {status === "loading" && !data && (
            <div className="space-y-4">
              <WeatherSkeleton />
              <WeatherSkeleton />
            </div>
          )}

          {status === "failed" && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100">
              Error: {error}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-1 gap-2">
              <WeatherCard
                city={data.location.name}
                temp={unit === "C" ? data.current.temp_c : data.current.temp_f}
                unit={unit}
                condition={data.current.condition.text}
                humidity={data.current.humidity}
                wind={data.current.wind_kph}
                icon={data.current.condition.icon}
              />
            </div>
          )}
          <WeatherChart />
          <ForecastList />
        </main>
      </div>
    </div>
  );
}

export default App;
