import Icon from './Icon';

export default function EmptyState({ icon = 'music', title, text, action }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-zinc-300 bg-white/60 px-6 py-16 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-base font-semibold tracking-tight">{title}</h3>
      {text && <p className="mt-1.5 max-w-xs text-sm text-zinc-500">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
