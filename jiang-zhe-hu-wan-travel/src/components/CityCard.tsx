import { useNavigate } from 'react-router-dom';
import type { City } from '../types';

const cityEmojis: Record<string, string> = {
  nanjing: '🏛️', suzhou: '🪷', wuxi: '💎', yangzhou: '🌸',
  changzhou: '🦕', zhenjiang: '🏯',
  hangzhou: '🌊', ningbo: '⚓', wenzhou: '⛰️', shaoxing: '🍶',
  jiaxing: '🏘️', huzhou: '🎋',
  shanghai: '🌃',
  hefei: '🌅', huangshan: '⛰️', wuhu: '🏙️', huizhou: '🏘️', anqing: '🎭',
};

export default function CityCard({ city }: { city: City }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/city/${city.id}`)}
      className="group flex items-center gap-3 w-full px-4 py-3 rounded-xl
        hover:bg-amber-50/80 transition-all duration-200 text-left"
    >
      <span className="text-2xl">{cityEmojis[city.id] || '📍'}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700 group-hover:text-amber-600 transition-colors">
            {city.name}
          </span>
          {city.visited && (
            <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">已去</span>
          )}
        </div>
        <p className="text-sm text-gray-400 truncate">{city.description}</p>
      </div>
      <svg className="w-4 h-4 text-gray-300 group-hover:text-amber-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
}
