import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { config } from '../config';
import { setUnauthorizedHandler } from '../services/api.client';
import { logout } from '../services/session.service';
import { UnlockContext } from './unlock-context';

import type { UnlockContextValue, UnlockData } from './unlock-context';
import type { ReactNode } from 'react';

interface UnlockProviderProps {
  children: ReactNode;
}

// Events that count as user activity and reset the idle auto-lock timer.
const ACTIVITY_EVENTS: readonly (keyof WindowEventMap)[] = [
  'pointerdown',
  'keydown',
  'mousemove',
  'wheel',
  'scroll',
  'touchstart',
];

export const UnlockProvider = ({ children }: UnlockProviderProps) => {
  const [data, setData] = useState<UnlockData | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const unlock = useCallback((next: UnlockData) => setData(next), []);
  const lock = useCallback(() => {
    setData(null);
    // Best-effort server-side logout: the in-memory key is already cleared, and the
    // cookie expires on its own even if this request fails.
    void logout().catch(() => {});
  }, []);

  // A 401 means the server session is gone (expired or invalid): drop the in-memory
  // key immediately so the vault redirects back to the unlock page.
  useEffect(() => {
    setUnauthorizedHandler(() => setData(null));
    return () => setUnauthorizedHandler(null);
  }, []);

  // Auto-lock the vault after a period of inactivity while it is unlocked.
  useEffect(() => {
    if (data === null) {
      return;
    }

    const clearTimer = () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    const resetTimer = () => {
      clearTimer();
      idleTimerRef.current = setTimeout(lock, config.idleLockTimeoutMs);
    };

    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, resetTimer, { passive: true }),
    );

    resetTimer();

    return () => {
      clearTimer();
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, resetTimer));
    };
  }, [data, lock]);

  const value = useMemo<UnlockContextValue>(
    () => ({
      isUnlocked: data !== null,
      vaultId: data?.vaultId ?? null,
      displayName: data?.displayName ?? null,
      masterKey: data?.masterKey ?? null,
      unlock,
      lock,
    }),
    [data, unlock, lock],
  );

  return <UnlockContext.Provider value={value}>{children}</UnlockContext.Provider>;
};
