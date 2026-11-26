import Icon from './Icon';
import { formatDuration } from '../utils/format';

function Equalizer() {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
      {[0, 1, 2].map((i) => <span key={i} className="eq-bar w-[3px] h-full rounded-full bg-white" />)}
    </span>
  );
}

/** Song row shared by the library and playlist views. */
export default function SongRow({ song, isCurrent, isPlaying, onPlay, actions, className = '', ...rest }) {
  return (
    <li
      className={`group flex items-center gap-3 rounded-xl px-2 py-2 transition-colors sm:px-3 ${
        isCurrent ? 'bg-indigo-50' : 'hover:bg-zinc-100'
      } ${className}`}
      {...rest}
    >
      <button
        type="button"
        onClick={onPlay}
        aria-label={`${isCurrent && isPlaying ? 'Pause' : 'Play'} ${song.title}`}
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
          isCurrent ? 'bg-indigo-600 text-white shadow-sm' : 'bg-zinc-100 text-zinc-600 group-hover:bg-white group-hover:shadow-sm'
        }`}
      >
        {isCurrent && isPlaying ? <Equalizer /> : <Icon name="play" className="h-3.5 w-3.5" />}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-medium ${isCurrent ? 'text-indigo-700' : 'text-zinc-900'}`}>{song.title}</p>
        <p className="truncate text-xs text-zinc-500">
          {song.artist}
          <span className="sm:hidden"> · {song.genre}</span>
        </p>
      </div>

      <span className="hidden shrink-0 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 sm:inline-block">{song.genre}</span>
      <span className="w-10 shrink-0 text-right text-xs tabular-nums text-zinc-500">{formatDuration(song.duration)}</span>
      {actions && <div className="flex shrink-0 items-center gap-1">{actions}</div>}
    </li>
  );
}
