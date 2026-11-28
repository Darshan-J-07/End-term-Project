import { useEffect, useState } from 'react';

const emptyData = [];

export function useUserCollection(userId, subscribe) {
  const [snapshot, setSnapshot] = useState(null);
  useEffect(() => {
    if (!userId) return;
    let active = true;
    const unsubscribe = subscribe(userId,
      (data) => { if (active) setSnapshot({ userId, data, error: null }); },
      (error) => { if (active) setSnapshot({ userId, data: emptyData, error }); }
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [userId, subscribe]);

  const current = userId && snapshot?.userId === userId ? snapshot : null;
  return { data: current?.data ?? emptyData, loading: Boolean(userId && !current), error: current?.error ?? null };
}
