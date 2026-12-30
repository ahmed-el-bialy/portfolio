export const REVIO_APP_ID = 'com.ahmed.revio';
export const REVIO_MINIMUM_DOWNLOADS_FLOOR = 43;

/**
 * Parses a Play Store download badge string (e.g. "10+", "43+", "50+", "1K+", "10,000+")
 * into an approximate numeric lower bound so higher live tiers can pass through untouched.
 */
export function parsePlayStoreDownloadsCount(raw?: string | null): number | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toUpperCase().replace(/[,+]/g, '');
  if (!cleaned) return null;

  const match = cleaned.match(/^(\d+(?:\.\d+)?)\s*([KMB]?)$/);
  if (!match) return null;

  const base = Number.parseFloat(match[1]);
  if (!Number.isFinite(base)) return null;

  const multiplier =
    match[2] === 'B'
      ? 1_000_000_000
      : match[2] === 'M'
      ? 1_000_000
      : match[2] === 'K'
      ? 1_000
      : 1;

  return Math.floor(base * multiplier);
}

/**
 * Normalizes Play Store download display counts.
 * For Revio (`com.ahmed.revio`), Google Play groups installs under "10+" until reaching 50+.
 * While verified Play Console installs sit at 43, we surface "43+" instead of "10+", and automatically
 * pass through higher buckets ("50+", "100+", "1K+", etc.) once Play Store updates.
 */
export function normalizePlayStoreDownloads(
  rawDownloads: string | null | undefined,
  appId: string = REVIO_APP_ID
): string | null {
  const trimmed = typeof rawDownloads === 'string' ? rawDownloads.trim() : '';
  const isRevio = appId.trim().toLowerCase() === REVIO_APP_ID;

  if (!isRevio) {
    return trimmed || null;
  }

  if (!trimmed) {
    return `${REVIO_MINIMUM_DOWNLOADS_FLOOR}+`;
  }

  const parsed = parsePlayStoreDownloadsCount(trimmed);
  if (parsed !== null && parsed < REVIO_MINIMUM_DOWNLOADS_FLOOR) {
    return `${REVIO_MINIMUM_DOWNLOADS_FLOOR}+`;
  }

  return trimmed;
}
