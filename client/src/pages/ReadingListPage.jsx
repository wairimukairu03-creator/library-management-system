import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Reading List</h1>
          <p className="text-sm text-slate-600">
            Saved locally and persists across page refreshes.
          </p>
        </div>

        {readingList.length > 0 && (
          <button
            type="button"
            onClick={clearList}
            className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 transition"
          >
            Clear List
          </button>
        )}
      </div>

      {readingList.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-slate-500">Your reading list is currently empty.</p>
          <Link
            to="/"
            className="inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {readingList.map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div>
                <Link
                  to={`/books/${book.id}`}
                  className="font-bold text-slate-900 hover:text-amber-700"
                >
                  {book.title}
                </Link>
                <p className="text-sm text-slate-600">by {book.author}</p>
              </div>

              <button
                type="button"
                onClick={() => removeBook(book.id)}
                className="rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-200 transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
