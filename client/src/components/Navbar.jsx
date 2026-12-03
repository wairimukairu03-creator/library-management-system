import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
          <span>📚</span>
          <span>City Library Catalog</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link to="/" className="hover:text-amber-300 transition">
            Catalog
          </Link>
        </div>
      </div>
    </nav>
  );
}
