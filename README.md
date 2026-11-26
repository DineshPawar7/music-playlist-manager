# Playlist Manager

A responsive React playlist manager built with Vite, Tailwind CSS, Axios, and localStorage.

## Run locally

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run lint
npm run build
```

## Features

- Load songs from `public/songs.json` with Axios.
- Search songs and filter them by genre.
- Create, rename, and delete playlists.
- Add, remove, and reorder playlist songs.
- Keep playlists after refresh with localStorage.
- Simulated player controls with next and previous actions.
- Responsive layouts for mobile, tablet, and desktop.

## Assumptions

- The player is a UI simulation; it does not play audio.
- Playlist data is stored only in the browser that created it.
- Song metadata is treated as read-only mock data.

## Possible improvements

- Add real audio previews and playback progress.
- Sync playlists to a backend account.
- Add drag-and-drop reordering.
- Add automated component and accessibility tests.
