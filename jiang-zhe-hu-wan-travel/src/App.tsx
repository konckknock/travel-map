import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProvinceCard from './components/ProvinceCard';
import CityDetail from './components/CityDetail';
import { provinceGroups } from './data/cities';

function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 font-display mb-3">
          江浙沪皖 · 旅行志
        </h1>
        <p className="text-gray-400">记录我们走过的每一座城市</p>
      </div>
      <div className="space-y-4">
        {provinceGroups.map((province) => (
          <ProvinceCard key={province.name} province={province} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/city/:cityId" element={<CityDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
