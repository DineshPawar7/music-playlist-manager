import Icon from './Icon';

const variants = {
  primary: 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:shadow-none',
  secondary: 'border border-zinc-200 bg-white text-zinc-900 shadow-sm hover:bg-zinc-50 hover:border-zinc-300 disabled:text-zinc-400 disabled:shadow-none disabled:hover:bg-white',
  ghost: 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 disabled:text-zinc-300 disabled:hover:bg-transparent',
  danger: 'bg-red-600 text-white shadow-sm hover:bg-red-500',
};
const sizes = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm' };

/** Shared button with optional icon and label support. */
export default function Button({ variant = 'primary', size = 'md', icon, label, children, className = '', ...props }) {
  const iconOnly = icon && !children;
  const shape = iconOnly ? (size === 'sm' ? 'w-8 px-0' : 'w-10 px-0') : '';
  return (
    <button
      type="button"
      aria-label={label}
      title={iconOnly ? label : undefined}
      className={`inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-xl font-medium transition active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:active:scale-100 ${variants[variant]} ${sizes[size]} ${shape} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
