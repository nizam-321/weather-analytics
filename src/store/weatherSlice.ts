import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

interface WeatherData {
  location: {
    name: string;
    region: string;
    country: string;
  };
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
      hour: Array<{ 
        time: string;
        temp_c: number;
        temp_f: number;
        condition: { text: string; icon: string };
      }>;
    }>;
  };
}

interface WeatherState {
  data: WeatherData | null;
  favorites: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  unit: 'C' | 'F';
  lastUpdated: number | null;
}

const initialState: WeatherState = {
  data: null,
  favorites: JSON.parse(localStorage.getItem('weather_favs') || '[]'),
  status: 'idle',
  error: null,
  unit: 'C',
  lastUpdated: null,
};

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city: string, { rejectWithValue }) => {
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      
    const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`
      );
      
      return res.data;
    } catch (error: any) {
      const message = error.response?.data?.error?.message || "City not found or API error";
      return rejectWithValue(message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {

    toggleUnit: (state) => {
      state.unit = state.unit === 'C' ? 'F' : 'C';
    },
    clearWeatherData: (state) => {
      state.data = null;
      state.status = 'idle';
    },
    addFavorite: (state, action: PayloadAction<string>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
        localStorage.setItem('weather_favs', JSON.stringify(state.favorites));
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(city => city !== action.payload);
      localStorage.setItem('weather_favs', JSON.stringify(state.favorites));
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action: PayloadAction<WeatherData>) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const {toggleUnit, clearWeatherData, addFavorite, removeFavorite } = weatherSlice.actions;
export default weatherSlice.reducer;