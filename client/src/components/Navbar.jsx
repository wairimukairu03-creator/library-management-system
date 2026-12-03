import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { readingList } = useReadingList();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
          <span>📚</span>
          <span>City Library Catalog</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-amber-300 transition">
            Catalog
          </Link>

          <Link
            to="/reading-list"
            className="flex items-center gap-1.5 hover:text-amber-300 transition"
          >
            <span>Reading List</span>
            <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-slate-900">
              {readingList.length}
            </span>
          </Link>

          <Link to="/book-space" className="hover:text-amber-300 transition">
            Book a Space
          </Link>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-semibold hover:bg-slate-600 transition"
            >
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs hover:bg-slate-700 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-900 hover:bg-amber-400 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
