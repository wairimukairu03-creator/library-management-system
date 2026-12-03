import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();
  const isAvailable = book.availableCopies > 0;
  const isInList = readingList.some((item) => item.id === book.id);

  const handleToggleList = (e) => {
    e.preventDefault();
    if (isInList) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  };

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/books/${book.id}`} className="block">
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
      </Link>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={handleToggleList}
          className={`rounded-lg px-3 py-1.5 font-semibold transition ${
            isInList
              ? 'bg-rose-100 text-rose-800 hover:bg-rose-200'
              : 'bg-slate-900 text-white hover:bg-slate-700'
          }`}
        >
          {isInList ? 'Remove from List' : '+ Reading List'}
        </button>

        <Link
          to={`/books/${book.id}`}
          className="font-medium text-slate-700 hover:underline"
        >
          Details →
        </Link>
      </div>
    </div>
  );
}
