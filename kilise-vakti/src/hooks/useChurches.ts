import { useCallback, useEffect, useState } from 'react';

import { fetchChurches } from '../lib/churches';
import type { Church } from '../types';

export function useChurches() {
  const [churches, setChurches] = useState<Church[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setChurches(await fetchChurches());
    } catch (caught) {
      setChurches([]);
      setError(caught instanceof Error ? caught.message : 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      void reload();
    }, 0);
    return () => clearTimeout(timeout);
  }, [reload]);

  return { churches, loading, error, reload };
}
