import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';
import { fetchWeather } from './store/weatherSlice';
import { WeatherCard } from './components/WeatherCard';
import { WeatherSkeleton } from './components/WeatherSkeleton';

function App() {
  const dispatch = useDispatch<AppDispatch>();

  const { data, status, error } = useSelector((state: RootState) => state.weather);

  const defaultCity = "Delhi"; 

  useEffect(() => {
    dispatch(fetchWeather(defaultCity));

    const interval = setInterval(() => {
      console.log("Refreshing weather data...");
      dispatch(fetchWeather(defaultCity));
    }, 60000); 

    return () => clearInterval(interval); 
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-5">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-white">Weather Analytics</h1>
        </header>

        <main>
          {status === 'loading' && !data && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WeatherSkeleton />
              <WeatherSkeleton />
            </div>
          )}

          {status === 'failed' && (
            <div className="bg-red-500/20 text-red-200 p-4 rounded-lg border border-red-500">
              Error: {error}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WeatherCard 
                city={data.location.name}
                temp={data.current.temp_c}
                condition={data.current.condition.text}
                humidity={data.current.humidity}
                wind={data.current.wind_kph}
                icon={data.current.condition.icon}
              />

            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;