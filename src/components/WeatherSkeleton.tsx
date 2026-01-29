export const WeatherSkeleton = () => (
  <div className="bg-white/5 animate-pulse p-6 rounded-2xl border border-white/10 w-full h-48">
    <div className="h-6 bg-white/10 rounded w-1/3 mb-4"></div>
    <div className="h-10 bg-white/10 rounded w-1/4 mb-6"></div>
    <div className="flex gap-4">
      <div className="h-4 bg-white/10 rounded w-16"></div>
      <div className="h-4 bg-white/10 rounded w-16"></div>
    </div>
  </div>
);