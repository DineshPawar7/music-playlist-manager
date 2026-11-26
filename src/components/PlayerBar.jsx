import Button from './Button';
import Icon from './Icon';
import { formatDuration } from '../utils/format';

export default function PlayerBar({ player }) {
  const { current, playing, elapsed, toggle, next, prev } = player;
  const progress = current ? Math.min(100, (elapsed / current.duration) * 100) : 0;

  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 shadow-xl shadow-zinc-900/10 backdrop-blur-xl">
        <div className="flex h-16 items-center gap-3 px-3 sm:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${current ? 'bg-indigo-600 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
              <Icon name="music" className="h-5 w-5" />
            </span>
            <div className="min-w-0" aria-live="polite">
              <p className="truncate text-sm font-medium">{current ? current.title : 'Nothing playing'}</p>
              <p className="truncate text-xs text-zinc-500">{current ? current.artist : 'Pick a song to start'}</p>
            </div>
          </div>

          <span className="hidden text-xs tabular-nums text-zinc-500 sm:block">
            {formatDuration(elapsed)} / {formatDuration(current ? current.duration : 0)}
          </span>

          <div className="flex items-center gap-1">
            <Button variant="ghost" icon="prev" label="Previous" onClick={prev} disabled={!current} />
            <Button icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} onClick={toggle} disabled={!current} className="rounded-full" />
            <Button variant="ghost" icon="next" label="Next" onClick={next} disabled={!current} />
          </div>
        </div>
        <div
          className="h-1 bg-zinc-100"
          role="progressbar"
          aria-label="Song progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full rounded-r-full bg-indigo-600 transition-[width] duration-1000 ease-linear" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </footer>
  );
}
