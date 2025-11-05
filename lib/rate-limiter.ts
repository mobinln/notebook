type Counter = {
  count: number;
  expiresAt: number;
};

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 20; // limit per IP per window

// simple Map keyed by IP -> Counter
const store = new Map<string, Counter>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || entry.expiresAt <= now) {
    // first request or window has expired → reset
    store.set(ip, { count: 1, expiresAt: now + WINDOW_MS });
    return false; // not limited
  }

  // window still active
  if (entry.count >= MAX_REQUESTS) {
    return true; // limit hit
  }

  // otherwise increment and allow
  entry.count += 1;
  return false;
}
