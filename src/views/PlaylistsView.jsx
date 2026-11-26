import Button from '../components/Button';
import PlaylistCard from '../components/PlaylistCard';
import EmptyState from '../components/EmptyState';
import { formatSummary, totalSeconds } from '../utils/format';

export default function PlaylistsView({ playlists, resolveSongs, status, onOpen, onCreate, onRename, onDelete }) {
  return (
    <section aria-labelledby="playlists-heading">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h1 id="playlists-heading" className="text-xl font-semibold tracking-tight">
            Playlists
          </h1>
          <p className="text-sm text-zinc-500">{playlists.length} {playlists.length === 1 ? 'playlist' : 'playlists'}</p>
        </div>
        <Button icon="plus" onClick={onCreate}>
          New playlist
        </Button>
      </div>

      {playlists.length === 0 ? (
        <EmptyState
          title="No playlists yet"
          text="Create a playlist, then add songs from the library."
          action={
            <Button icon="plus" onClick={onCreate}>
              Create playlist
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map((p) => {
            const songs = resolveSongs(p);
            return (
              <PlaylistCard
                key={p.id}
                playlist={p}
                summary={status === 'ready' ? formatSummary(songs.length, totalSeconds(songs)) : ''}
                onOpen={() => onOpen(p.id)}
                onRename={() => onRename(p.id)}
                onDelete={() => onDelete(p.id)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
