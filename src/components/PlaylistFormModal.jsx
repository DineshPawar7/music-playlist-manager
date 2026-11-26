import { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import { Input } from './Input';
import { validatePlaylistName } from '../utils/validation';

/** Form used for both creating and renaming playlists. */
export default function PlaylistFormModal({ playlist, playlists, onSubmit, onClose }) {
  const [name, setName] = useState(playlist?.name ?? '');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = validatePlaylistName(name, playlists, playlist?.id);
    if (message) return setError(message);
    onSubmit(name);
  };

  return (
    <Modal title={playlist ? 'Rename playlist' : 'New playlist'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Name"
          value={name}
          maxLength={50}
          autoFocus
          placeholder="e.g. Late night drive"
          error={error}
          onChange={(e) => {
            setName(e.target.value);
            setError('');
          }}
        />
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{playlist ? 'Save' : 'Create'}</Button>
        </div>
      </form>
    </Modal>
  );
}
