import { useCallback, useMemo, useState } from 'react';
import useSongs from './hooks/useSongs';
import usePlaylists from './hooks/usePlaylists';
import usePlayer from './hooks/usePlayer';
import Icon from './components/Icon';
import PlayerBar from './components/PlayerBar';
import PlaylistFormModal from './components/PlaylistFormModal';
import AddToPlaylistModal from './components/AddToPlaylistModal';
import ConfirmModal from './components/ConfirmModal';
import LibraryView from './views/LibraryView';
import PlaylistsView from './views/PlaylistsView';
import PlaylistDetail from './views/PlaylistDetail';

const TABS = [
  { id: 'library', label: 'Library' },
  { id: 'playlists', label: 'Playlists' },
];

export default function App() {
  const { songs, status, reload } = useSongs();
  const store = usePlaylists();
  const player = usePlayer();

  const [tab, setTab] = useState('library');
  const [openId, setOpenId] = useState(null);
  // The active modal and its related data.
  const [modal, setModal] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);

  const songsById = useMemo(() => new Map(songs.map((s) => [s.id, s])), [songs]);
  const resolveSongs = (playlist) => playlist.songIds.map((id) => songsById.get(id)).filter(Boolean);

  const openPlaylist = store.playlists.find((p) => p.id === openId);
  const modalPlaylist = modal?.id ? store.playlists.find((p) => p.id === modal.id) : null;

  const goTab = (id) => {
    setTab(id);
    setOpenId(null);
  };

  const handleCreate = (name) => {
    store.create(name);
    closeModal();
  };

  const handleRename = (name) => {
    store.rename(modal.id, name);
    closeModal();
  };

  const handleDelete = () => {
    store.remove(modal.id);
    if (openId === modal.id) setOpenId(null);
    closeModal();
  };

  const handleCreateAndAdd = (name) => {
    const playlist = store.create(name);
    store.addSong(playlist.id, modal.song.id);
    closeModal();
  };

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <Icon name="music" className="h-5 w-5" />
            <span className="hidden sm:inline">Playlist Manager</span>
          </div>
          <nav className="flex gap-1" aria-label="Main">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goTab(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                  tab === t.id ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-200/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {tab === 'library' && (
          <LibraryView
            songs={songs}
            status={status}
            onRetry={reload}
            player={player}
            onAddToPlaylist={(song) => setModal({ type: 'add', song })}
          />
        )}

        {tab === 'playlists' && !openPlaylist && (
          <PlaylistsView
            playlists={store.playlists}
            resolveSongs={resolveSongs}
            status={status}
            onOpen={setOpenId}
            onCreate={() => setModal({ type: 'create' })}
            onRename={(id) => setModal({ type: 'rename', id })}
            onDelete={(id) => setModal({ type: 'delete', id })}
          />
        )}

        {tab === 'playlists' && openPlaylist && (
          <PlaylistDetail
            playlist={openPlaylist}
            songs={resolveSongs(openPlaylist)}
            status={status}
            player={player}
            onBack={() => setOpenId(null)}
            onRename={() => setModal({ type: 'rename', id: openPlaylist.id })}
            onDelete={() => setModal({ type: 'delete', id: openPlaylist.id })}
            onMove={(from, to) => store.moveSong(openPlaylist.id, from, to)}
            onRemoveSong={(songId) => store.removeSong(openPlaylist.id, songId)}
            onBrowse={() => goTab('library')}
          />
        )}
      </main>

      <PlayerBar player={player} />

      {modal?.type === 'add' && (
        <AddToPlaylistModal
          song={modal.song}
          playlists={store.playlists}
          onAdd={(playlistId) => store.addSong(playlistId, modal.song.id)}
          onCreateAndAdd={handleCreateAndAdd}
          onClose={closeModal}
        />
      )}
      {modal?.type === 'create' && <PlaylistFormModal playlists={store.playlists} onSubmit={handleCreate} onClose={closeModal} />}
      {modal?.type === 'rename' && modalPlaylist && (
        <PlaylistFormModal playlist={modalPlaylist} playlists={store.playlists} onSubmit={handleRename} onClose={closeModal} />
      )}
      {modal?.type === 'delete' && modalPlaylist && (
        <ConfirmModal
          title="Delete playlist?"
          message={`"${modalPlaylist.name}" will be permanently deleted. The songs stay in your library.`}
          onConfirm={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
