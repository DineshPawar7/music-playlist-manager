import Button from './Button';
import Icon from './Icon';

// Keep playlist covers visually consistent across renders.
const COVERS = [
  'from-indigo-500 to-violet-500', 'from-sky-500 to-indigo-500', 'from-emerald-500 to-teal-500',
  'from-amber-500 to-orange-500', 'from-rose-500 to-pink-500', 'from-fuchsia-500 to-purple-500',
];
const coverFor = (name) => COVERS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % COVERS.length];

export default function PlaylistCard({ playlist, summary, onOpen, onRename, onDelete }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={onOpen}
        className="flex min-w-0 flex-1 items-center gap-3 rounded-t-2xl p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
      >
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm ${coverFor(playlist.name)}`}>
          <Icon name="music" className="h-6 w-6" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{playlist.name}</span>
          <span className="block truncate text-xs text-zinc-500">{summary || '\u00a0'}</span>
        </span>
      </button>
      <div className="flex justify-end gap-1 border-t border-zinc-100 px-2 py-1.5 sm:opacity-0 sm:transition-opacity sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
        <Button variant="ghost" size="sm" icon="edit" label={`Rename ${playlist.name}`} onClick={onRename} />
        <Button variant="ghost" size="sm" icon="trash" label={`Delete ${playlist.name}`} onClick={onDelete} />
      </div>
    </div>
  );
}
