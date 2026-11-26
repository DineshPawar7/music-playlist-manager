export default function SongListSkeleton({ rows = 6 }) {
  return (
    <ul className="space-y-1" aria-busy="true" aria-label="Loading songs">
      {Array.from({ length: rows }, (_, i) => (
        <li key={i} className="flex animate-pulse items-center gap-3 px-2 py-2 sm:px-3">
          <div className="h-9 w-9 shrink-0 rounded-full bg-zinc-200" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-3 w-2/5 rounded bg-zinc-200" />
            <div className="h-3 w-1/4 rounded bg-zinc-100" />
          </div>
          <div className="h-3 w-9 rounded bg-zinc-200" />
        </li>
      ))}
    </ul>
  );
}
