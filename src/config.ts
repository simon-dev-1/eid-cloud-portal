const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').trim();

const DEFAULT_IDLE_LOCK_TIMEOUT_MS = 5 * 60 * 1000;

const idleLockTimeoutMs = (() => {
  const raw = (import.meta.env.VITE_IDLE_LOCK_TIMEOUT_MS ?? '').trim();
  if (raw === '') {
    return DEFAULT_IDLE_LOCK_TIMEOUT_MS;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_IDLE_LOCK_TIMEOUT_MS;
})();

export const config = {
  apiBaseUrl,
  idleLockTimeoutMs,
};
