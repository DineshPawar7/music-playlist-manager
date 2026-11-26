import { useState } from 'react';
import Button from '../components/Button';
import Icon from '../components/Icon';
import SongRow from '../components/SongRow';
import SongListSkeleton from '../components/SongListSkeleton';
import EmptyState from '../components/EmptyState';
import { formatSummary, totalSeconds } from '../utils/format';

export default function PlaylistDetail({ playlist, songs, status, player, onBack, onRename, onDelete, onMove, onRemoveSong, onBrowse }) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const resetDrag = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDrop = (index) => {
    if (dragIndex !== null && dragIndex !== index) onMove(dragIndex, index);
    resetDrag();
  };

  return (
    <section aria-labelledby="playlist-heading">
      <Button variant="ghost" size="sm" icon="back" onClick={onBack} className="-ml-2 mb-3">
        All playlists
      </Button>

      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 id="playlist-heading" className="truncate text-xl font-semibold tracking-tight">
            {playlist.name}
          </h1>
          <p className="text-sm text-zinc-500">{status === 'ready' ? formatSummary(songs.length, totalSeconds(songs)) : ''}</p>
        </div>
        <div className="flex items-center gap-1">
          <Button icon="play" disabled={songs.length === 0} onClick={() => player.play(songs, 0)}>
            Play all
          </Button>
          <Button variant="ghost" icon="edit" label="Rename playlist" onClick={onRename} />
          <Button variant="ghost" icon="trash" label="Delete playlist" onClick={onDelete} />
        </div>
      </div>

      {status === 'loading' && <SongListSkeleton rows={4} />}

      {status === 'ready' && songs.length === 0 && (
        <EmptyState
          title="This playlist is empty"
          text="Browse the library and add a few songs."
          action={
            <Button variant="secondary" onClick={onBrowse}>
              Browse library
            </Button>
          }
        />
      )}

      {status === 'ready' && songs.length > 0 && (
        <ul className="space-y-0.5">
          {songs.map((song, i) => (
            <SongRow
              key={song.id}
              song={song}
              isCurrent={player.current?.id === song.id}
              isPlaying={player.playing}
              onPlay={() => player.playFrom(songs, song)}
              draggable
              onDragStart={() => setDragIndex(i)}
              onDragOver={(e) => {
                e.preventDefault();
                setOverIndex(i);
              }}
              onDrop={() => handleDrop(i)}
              onDragEnd={resetDrag}
              className={`${dragIndex === i ? 'opacity-40' : ''} ${
                overIndex === i && dragIndex !== null && dragIndex !== i ? 'shadow-[0_-2px_0_0_theme(colors.zinc.900)]' : ''
              }`}
              actions={
                <>
                  <span className="hidden cursor-grab text-zinc-400 md:block" aria-hidden="true">
                    <Icon name="grip" />
                  </span>
                  <Button variant="ghost" size="sm" icon="up" label={`Move ${song.title} up`} disabled={i === 0} onClick={() => onMove(i, i - 1)} />
                  <Button variant="ghost" size="sm" icon="down" label={`Move ${song.title} down`} disabled={i === songs.length - 1} onClick={() => onMove(i, i + 1)} />
                  <Button variant="ghost" size="sm" icon="x" label={`Remove ${song.title}`} onClick={() => onRemoveSong(song.id)} />
                </>
              }
            />
          ))}
        </ul>
      )}
    </section>
  );
}
