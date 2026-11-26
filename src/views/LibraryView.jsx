import { useMemo, useState } from 'react';
import Button from '../components/Button';
import { Input, Select } from '../components/Input';
import SongRow from '../components/SongRow';
import SongListSkeleton from '../components/SongListSkeleton';
import EmptyState from '../components/EmptyState';

export default function LibraryView({ songs, status, onRetry, player, onAddToPlaylist }) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('all');

  const genres = useMemo(() => [...new Set(songs.map((s) => s.genre))].sort(), [songs]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return songs.filter(
      (s) => (genre === 'all' || s.genre === genre) && (!q || `${s.title} ${s.artist}`.toLowerCase().includes(q))
    );
  }, [songs, query, genre]);

  const clearFilters = () => {
    setQuery('');
    setGenre('all');
  };

  return (
    <section aria-labelledby="library-heading">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 id="library-heading" className="text-xl font-semibold tracking-tight">
            Library
          </h1>
          <p className="text-sm text-zinc-500">
            {status === 'ready' ? `${results.length} of ${songs.length} songs` : 'Browse and add songs to playlists'}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[16rem_10rem]">
          <Input
            type="search"
            icon="search"
            aria-label="Search songs"
            placeholder="Search title or artist"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Select
            label="Filter by genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            options={[{ value: 'all', label: 'All genres' }, ...genres.map((g) => ({ value: g, label: g }))]}
          />
        </div>
      </div>

      {status === 'loading' && <SongListSkeleton />}

      {status === 'error' && (
        <EmptyState
          icon="x"
          title="Couldn't load songs"
          text="Check your connection and try again."
          action={<Button onClick={onRetry}>Retry</Button>}
        />
      )}

      {status === 'ready' && results.length === 0 && (
        <EmptyState
          icon="search"
          title="No results"
          text="No songs match your search or genre filter."
          action={
            <Button variant="secondary" onClick={clearFilters}>
              Clear filters
            </Button>
          }
        />
      )}

      {status === 'ready' && results.length > 0 && (
        <ul className="space-y-0.5">
          {results.map((song) => (
            <SongRow
              key={song.id}
              song={song}
              isCurrent={player.current?.id === song.id}
              isPlaying={player.playing}
              onPlay={() => player.playFrom(results, song)}
              actions={
                <Button variant="secondary" size="sm" icon="plus" label={`Add ${song.title} to playlist`} onClick={() => onAddToPlaylist(song)}>
                  <span className="hidden sm:inline">Add</span>
                </Button>
              }
            />
          ))}
        </ul>
      )}
    </section>
  );
}
