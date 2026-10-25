import { useCallback, useState } from 'react';

export default function useFetch(fetcher) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const run = useCallback(async () => {
    setLoading(true); setError('');
    try { setData(await fetcher()); }
    catch { setError('Could not load data. Please try again.'); }
    finally { setLoading(false); }
  }, [fetcher]);
  return { data, loading, error, retry: run };
}
