import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useReadingList } from '../context/ReadingListContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookDetail() {
  const { id } = useParams();
  const { readingList, addBook, removeBook } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    axios
      .get(`${API_URL}/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setError('Book not found or could not be loaded.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="h-64 rounded-xl bg-slate-200 animate-pulse" />;
  }

  if (error || !book) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
        <Link to="/" className="text-sm font-medium text-slate-800 hover:underline">
          ← Back to Catalog
        </Link>
      </div>
    );
  }

  const isInList = readingList.some((item) => item.id === book.id);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link to="/" className="inline-block text-sm font-medium text-slate-600 hover:text-slate-900">
        ← Back to Catalog
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
            {book.genre?.name || 'General'}
          </span>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              book.availableCopies > 0
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-rose-100 text-rose-800'
            }`}
          >
            {book.availableCopies} / {book.totalCopies} Copies Available
          </span>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">{book.title}</h1>
          <p className="mt-2 text-lg text-slate-600">by {book.author}</p>
        </div>

        <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-sm">
          <div>
            <dt className="text-slate-500">ISBN</dt>
            <dd className="font-mono font-medium text-slate-900 mt-0.5">{book.isbn}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Catalog ID</dt>
            <dd className="font-medium text-slate-900 mt-0.5">#{book.id}</dd>
          </div>
        </dl>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => (isInList ? removeBook(book.id) : addBook(book))}
            className={`w-full rounded-xl py-2.5 text-sm font-semibold transition ${
              isInList
                ? 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isInList ? 'Remove from Reading List' : 'Add to Reading List'}
          </button>
        </div>
      </div>
    </div>
  );
}
