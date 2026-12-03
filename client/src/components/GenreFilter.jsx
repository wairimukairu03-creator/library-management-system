import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function GenreFilter({ selectedGenre, onSelectGenre }) {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_URL}/genres`)
      .then((res) => setGenres(res.data))
      .catch((err) => console.error('Failed to load genres:', err));
  }, []);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelectGenre('')}
        className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
          selectedGenre === ''
            ? 'bg-slate-900 text-white'
            : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
        }`}
      >
        All Genres
      </button>

      {genres.map((genre) => (
        <button
          key={genre.id}
          type="button"
          onClick={() => onSelectGenre(String(genre.id))}
          className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
            selectedGenre === String(genre.id)
              ? 'bg-slate-900 text-white'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}
