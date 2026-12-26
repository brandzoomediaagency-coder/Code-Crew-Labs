/**
 * Counts recent messages in memory. Enough for one Node.js server, which is how this site is hosted.
 * The address comes from a header that can be faked, so there is also a limit for everyone together.
 */
const WINDOW = 10 * 60 * 1000;
const PER_ADDRESS = 5;
const EVERYONE = 60;
const seen = new Map<string, number[]>();

export function tooMany(address: string, now = Date.now()): boolean {
  let total = 0;
  for (const [key, times] of seen) {
    const recent = times.filter((t) => now - t < WINDOW);
    if (recent.length) seen.set(key, recent);
    else seen.delete(key);
    total += recent.length;
  }
  const mine = seen.get(address) ?? [];
  if (mine.length >= PER_ADDRESS || total >= EVERYONE) return true;
  seen.set(address, [...mine, now]);
  return false;
}
