import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const isAvailable = book.availableCopies > 0;

  return (
    <Link
      to={`/books/${book.id}`}
      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
            {book.genre?.name || 'General'}
          </span>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              isAvailable
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {isAvailable
              ? `${book.availableCopies} of ${book.totalCopies} available`
              : 'Checked out'}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition line-clamp-2">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">by {book.author}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>ISBN: {book.isbn}</span>
        <span className="font-medium text-slate-800 group-hover:underline">
          View details →
        </span>
      </div>
    </Link>
  );
}
