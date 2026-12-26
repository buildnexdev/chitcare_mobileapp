import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './auth/AuthContext';

export function useMemberQuery<T>(loader: (token: string) => Promise<T>) {
  const { session } = useAuth();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    if (!session) return;
    setLoading(true);
    setError(null);
    try {
      setData(await loader(session.token));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load.');
    } finally {
      setLoading(false);
    }
  }, [loader, session]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { data, error, loading, reload };
}
