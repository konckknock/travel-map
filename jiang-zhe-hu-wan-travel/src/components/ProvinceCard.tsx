import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CityCard from './CityCard';
import type { ProvinceGroup } from '../types';

const provinceColors: Record<string, { bg: string; text: string; icon: string }> = {
  '江苏': { bg: 'from-rose-100 to-pink-50', text: 'text-rose-600', icon: '🌸' },
  '浙江': { bg: 'from-sky-100 to-cyan-50', text: 'text-sky-600', icon: '🌊' },
  '上海': { bg: 'from-violet-100 to-purple-50', text: 'text-violet-600', icon: '✨' },
  '安徽': { bg: 'from-emerald-100 to-teal-50', text: 'text-emerald-600', icon: '🏔️' },
};

export default function ProvinceCard({ province }: { province: ProvinceGroup }) {
  const [expanded, setExpanded] = useState(false);
  const colors = provinceColors[province.name];

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full px-6 py-5 bg-gradient-to-r ${colors.bg} transition-colors`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{colors.icon}</span>
            <div>
              <h2 className={`text-xl font-bold ${colors.text}`}>{province.name}</h2>
              <p className="text-sm text-gray-400">{province.cities.length} 个城市</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg className={`w-5 h-5 ${colors.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 pt-1 space-y-0.5">
              {province.cities.map((city) => (
                <CityCard key={city.id} city={city} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
