/** Return a validation message, or an empty string when valid. */
export function validatePlaylistName(name, playlists, exceptId = null) {
  const trimmed = name.trim();
  if (!trimmed) return 'Playlist name is required.';
  const taken = playlists.some((p) => p.id !== exceptId && p.name.trim().toLowerCase() === trimmed.toLowerCase());
  return taken ? 'A playlist with this name already exists.' : '';
}
