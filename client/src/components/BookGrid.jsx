import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError('');

    const params = { limit: 50 };
    if (genreId) params.genreId = genreId;
    if (search) params.search = search;

    axios
      .get(`${API_URL}/books`, { params })
      .then((res) => {
        if (!isMounted) return;
        const list = Array.isArray(res.data) ? res.data : res.data.data || [];
        setBooks(list);
      })
      .catch(() => {
        if (!isMounted) return;
        setError('Unable to load books. Make sure your NestJS backend is running on port 3000.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [genreId, search]);

  const sortedBooks = useMemo(() => {
    const copy = [...books];
    if (sortBy === 'title-asc') {
      copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
      copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'author-asc') {
      copy.sort((a, b) => a.author.localeCompare(b.author));
    }
    return copy;
  }, [books, sortBy]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, idx) => (
          <div key={idx} className="h-44 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (sortedBooks.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        No books matched your search or genre filter.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
