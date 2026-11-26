/** Format seconds as m:ss. */
export const formatDuration = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

/** Format a playlist count and total duration. */
export const formatSummary = (count, totalSeconds) => {
  const songs = `${count} ${count === 1 ? 'song' : 'songs'}`;
  if (count === 0) return songs;
  const mins = Math.max(1, Math.round(totalSeconds / 60));
  const time = mins >= 60 ? `${Math.floor(mins / 60)} hr${mins % 60 ? ` ${mins % 60} min` : ''}` : `${mins} min`;
  return `${songs} · ${time}`;
};

export const totalSeconds = (songs) => songs.reduce((sum, s) => sum + s.duration, 0);
