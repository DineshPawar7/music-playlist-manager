import { useCallback, useEffect, useState } from 'react';

/** Simulated player controls with a one-second progress timer. */
export default function usePlayer() {
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const current = queue[index] ?? null;

  const play = useCallback((list, startIndex = 0) => {
    if (!list.length) return;
    setQueue(list);
    setIndex(startIndex);
    setElapsed(0);
    setPlaying(true);
  }, []);

  const next = useCallback(() => {
    if (!queue.length) return;
    setIndex((i) => (i + 1) % queue.length);
    setElapsed(0);
  }, [queue.length]);

  const prev = useCallback(() => {
    if (!queue.length) return;
    if (elapsed > 3) return setElapsed(0); // Restart the current song first.
    setIndex((i) => (i - 1 + queue.length) % queue.length);
    setElapsed(0);
  }, [queue.length, elapsed]);

  const toggle = useCallback(() => {
    if (current) setPlaying((p) => !p);
  }, [current]);

  /** Toggle the current song or start the selected song. */
  const playFrom = useCallback(
    (list, song) => (current?.id === song.id ? toggle() : play(list, list.findIndex((s) => s.id === song.id))),
    [current, toggle, play]
  );

  useEffect(() => {
    if (!playing || !current) return undefined;
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, [playing, current]);

  useEffect(() => {
    if (current && elapsed >= current.duration) next();
  }, [elapsed, current, next]);

  return { current, playing, elapsed, play, playFrom, next, prev, toggle };
}
