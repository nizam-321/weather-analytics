import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface WeatherData {
  location: { name: string; region: string; country: string };
  current: {
    temp_c: number;
    temp_f: number;
    condition: { text: string; icon: string };
    humidity: number;
    wind_kph: number;
    pressure_mb: number;
    uv: number;
    vis_km: number;
    dewpoint_c: number;
    dewpoint_f: number;
  };
  forecast: {
    forecastday: Array<{
      date: string;
      day: {
        maxtemp_c: number;
        mintemp_c: number;
        avgtemp_c: number;
        condition: { text: string; icon: string };
        daily_chance_of_rain: number;
      };
      hour: Array<{ time: string; temp_c: number; temp_f: number; precip_mm?: number; wind_kph?: number; wind_degree?: number; condition: { text: string; icon: string } }>;
    }>;
  };
}

interface WeatherState {
  data: Record<string, WeatherData>;
  favorites: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  unit: 'C' | 'F';
  lastUpdated: Record<string, number>;
}

const initialState: WeatherState = {
  data: {},
  favorites: JSON.parse(localStorage.getItem('weather_favs') || '[]'),
  status: 'idle',
  error: null,
  unit: 'C',
  lastUpdated: {},
};

type FetchArg = string | { city: string; force?: boolean };

export const fetchWeatherByCity = createAsyncThunk(
  'weather/fetchWeatherByCity',
  async (arg: FetchArg, { getState, rejectWithValue }) => {
    const { city, force } = typeof arg === 'string' ? { city: arg, force: false } : arg;
    const state = getState() as { weather: WeatherState };
    const last = state.weather.lastUpdated[city];
    const age = last ? Date.now() - last : Infinity;

    if (!force && last && age < 60_000) {
      console.debug(`[weather] Returning cached data for ${city} (age ${age}ms)`);
      return { city, data: state.weather.data[city] };
    }

    try {
      console.debug(`[weather] ${force ? 'Force-fetching' : 'Cache stale or missing for'} ${city}; fetching fresh data`);
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const res = await axios.get('https://api.weatherapi.com/v1/forecast.json', {
        params: { key: apiKey, q: city, days: 7, aqi: 'no', alerts: 'no' },
      });
      console.info(`[weather] Fetched fresh data for ${city}`);
      return { city, data: res.data };
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const msg = err.response?.data?.error?.message ?? err.message ?? 'City not found or API error';
        console.error(`[weather] Fetch failed for ${city}: ${msg}`);
        return rejectWithValue(msg);
      }
      const fallback = String(err ?? 'City not found or API error');
      console.error(`[weather] Fetch failed for ${city}: ${fallback}`);
      return rejectWithValue(fallback);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    toggleUnit(state) {
      state.unit = state.unit === 'C' ? 'F' : 'C';
    },
    addFavorite(state, action: PayloadAction<string>) {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
        localStorage.setItem('weather_favs', JSON.stringify(state.favorites));
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.favorites = state.favorites.filter((c) => c !== action.payload);
      localStorage.setItem('weather_favs', JSON.stringify(state.favorites));
    },
    clearCityData(state, action: PayloadAction<string>) {
      delete state.data[action.payload];
      delete state.lastUpdated[action.payload];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCity.pending, (state, action) => {
        state.status = 'loading';
        state.error = null;
        console.debug(`[weather] Fetch pending for ${action.meta.arg}`);
      })
      .addCase(fetchWeatherByCity.fulfilled, (state, action) => {
        const { city, data } = action.payload as { city: string; data: WeatherData };
        state.status = 'succeeded';
        state.data[city] = data;
        state.lastUpdated[city] = Date.now();
        console.debug(`[weather] Fetch fulfilled for ${city}; cached at ${state.lastUpdated[city]}`);
      })
      .addCase(fetchWeatherByCity.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
        console.error(`[weather] Fetch rejected: ${state.error}`);
      });
  },
});

export const { toggleUnit, addFavorite, removeFavorite, clearCityData } = weatherSlice.actions;
export default weatherSlice.reducer;