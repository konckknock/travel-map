import { Link } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🗺️</span>
            <span className="text-lg font-semibold text-gray-700 group-hover:text-amber-600 transition-colors">
              江浙沪皖 · 旅行志
            </span>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        {children}
      </main>
      <footer className="text-center py-4 text-sm text-gray-400 border-t border-amber-50">
        记录我们的每一段旅程 ❤️
      </footer>
    </div>
  );
}
