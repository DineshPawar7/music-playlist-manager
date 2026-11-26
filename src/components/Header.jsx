import { useState } from 'react';
import Icon from './Icon';

const TABS = [
  { id: 'library', label: 'Library' },
  { id: 'playlists', label: 'Playlists' },
];

export default function Header() {
  const [tab, setTab] = useState('library');
   const [openId, setOpenId] = useState(null);


  const goTab = (id) => {
    setTab(id);
    setOpenId(null);
  };




  return (
    <div>
       <header className="sticky top-0 z-30 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <Icon name="music" className="h-5 w-5" />
            <span className="hidden sm:inline">Playlist Manager</span>
          </div>
          <nav className="flex gap-1" aria-label="Main">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goTab(t.id)}
                aria-current={tab === t.id ? 'page' : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 ${
                  tab === t.id ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-200/60'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
    </div>
  )
}

