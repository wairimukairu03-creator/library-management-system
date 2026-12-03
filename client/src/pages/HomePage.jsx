import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('default');

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Library Catalog</h1>
        <SearchBar
          onSearch={setSearch}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <GenreFilter
          selectedGenre={genreId}
          onSelectGenre={setGenreId}
        />
      </div>

      <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
    </div>
  );
}
