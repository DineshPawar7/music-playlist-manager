import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

export default function useSongs() {
  const [songs, setSongs] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error

  const load = useCallback(() => {
    const controller = new AbortController();
    setStatus('loading');
    axios
      .get(`${import.meta.env.BASE_URL}songs.json`, { signal: controller.signal })
      .then((res) => {
        setSongs(res.data);
        setStatus('ready');
      })
      .catch((err) => {
        if (!axios.isCancel(err)) setStatus('error');
      });
    return () => controller.abort();
  }, []);

  useEffect(() => load(), [load]);

  return { songs, status, reload: load };
}
