import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import { Input } from './Input';
import { validatePlaylistName } from '../utils/validation';

export default function AddToPlaylistModal({ song, playlists, onAdd, onCreateAndAdd, onClose }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    const message = validatePlaylistName(name, playlists);
    if (message) return setError(message);
    onCreateAndAdd(name);
    setName('');
  };

  return (
    <Modal title="Add to playlist" onClose={onClose}>
      <p className="mb-4 truncate text-sm text-zinc-500">
        <span className="font-medium text-zinc-900">{song.title}</span> · {song.artist}
      </p>

      {playlists.length > 0 && (
        <ul className="mb-5 divide-y divide-zinc-100 rounded-lg border border-zinc-200">
          {playlists.map((p) => {
            const added = p.songIds.includes(song.id);
            return (
              <li key={p.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-zinc-500">{p.songIds.length} {p.songIds.length === 1 ? 'song' : 'songs'}</p>
                </div>
                <Button
                  size="sm"
                  variant={added ? 'ghost' : 'secondary'}
                  icon={added ? 'check' : 'plus'}
                  disabled={added}
                  onClick={() => onAdd(p.id)}
                >
                  {added ? 'Added' : 'Add'}
                </Button>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={handleCreate} noValidate className="space-y-3">
        <Input
          label={playlists.length ? 'Or create a new playlist' : 'Create your first playlist'}
          value={name}
          maxLength={50}
          placeholder="Playlist name"
          error={error}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
        />
        <Button type="submit" variant="secondary" icon="plus" className="w-full">
          Create and add song
        </Button>
      </form>
    </Modal>
  );
}
