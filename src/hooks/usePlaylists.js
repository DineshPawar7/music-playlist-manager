import useLocalStorage from './useLocalStorage';

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

/** Store playlist records and resolve song details from the library when rendered. */
export default function usePlaylists() {
  const [playlists, setPlaylists] = useLocalStorage('mpm.playlists.v1', []);

  const update = (id, fn) => setPlaylists((list) => list.map((p) => (p.id === id ? fn(p) : p)));

  const create = (name) => {
    const playlist = { id: uid(), name: name.trim(), songIds: [] };
    setPlaylists((list) => [...list, playlist]);
    return playlist;
  };

  const rename = (id, name) => update(id, (p) => ({ ...p, name: name.trim() }));

  const remove = (id) => setPlaylists((list) => list.filter((p) => p.id !== id));

  // Guard against adding the same song twice.
  const addSong = (id, songId) =>
    update(id, (p) => (p.songIds.includes(songId) ? p : { ...p, songIds: [...p.songIds, songId] }));

  const removeSong = (id, songId) => update(id, (p) => ({ ...p, songIds: p.songIds.filter((s) => s !== songId) }));

  const moveSong = (id, from, to) =>
    update(id, (p) => {
      if (to < 0 || to >= p.songIds.length || from === to) return p;
      const ids = [...p.songIds];
      const [moved] = ids.splice(from, 1);
      ids.splice(to, 0, moved);
      return { ...p, songIds: ids };
    });

  return { playlists, create, rename, remove, addSong, removeSong, moveSong };
}
