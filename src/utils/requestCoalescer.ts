interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

export interface CoalesceOptions<T> {
  ttlMs?: number;
  forceRefresh?: boolean;
  shouldCache?: (value: T) => boolean;
}

export interface RequestCoalescer {
  coalesce<T>(
    key: string,
    fetcher: () => Promise<T>,
    options?: CoalesceOptions<T>
  ): Promise<T>;
  invalidate(keyPrefix?: string): void;
  clear(): void;
  getStats(): { cachedCount: number; inFlightCount: number };
}

/**
 * Deduplicates concurrent identical async calls (in-flight promise sharing)
 * and optionally caches resolved values for a bounded TTL. Errors are never cached.
 */
export function createRequestCoalescer(
  defaultTtlMs: number = 1000 * 60 * 5,
  maxEntries: number = 200
): RequestCoalescer {
  const inFlight = new Map<string, Promise<unknown>>();
  const cache = new Map<string, CacheEntry<unknown>>();

  const pruneExpired = (now: number) => {
    for (const [k, entry] of cache.entries()) {
      if (entry.expiresAt <= now) {
        cache.delete(k);
      }
    }
    while (cache.size > maxEntries) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey === undefined) break;
      cache.delete(oldestKey);
    }
  };

  return {
    async coalesce<T>(
      key: string,
      fetcher: () => Promise<T>,
      options: CoalesceOptions<T> = {}
    ): Promise<T> {
      const {
        ttlMs = defaultTtlMs,
        forceRefresh = false,
        shouldCache,
      } = options;
      const now = Date.now();

      if (!forceRefresh) {
        const cached = cache.get(key);
        if (cached && cached.expiresAt > now) {
          return cached.value as T;
        }
        if (cached) {
          cache.delete(key);
        }
      }

      const flightKey = forceRefresh ? `${key}::__refresh` : key;
      const existingFlight = inFlight.get(flightKey);
      if (existingFlight) {
        return existingFlight as Promise<T>;
      }

      const promise = (async () => {
        try {
          const result = await fetcher();
          const allowCache =
            ttlMs > 0 && (shouldCache ? shouldCache(result) : true);
          if (allowCache) {
            pruneExpired(Date.now());
            cache.set(key, {
              value: result,
              expiresAt: Date.now() + ttlMs,
            });
          } else if (forceRefresh) {
            cache.delete(key);
          }
          return result;
        } finally {
          inFlight.delete(flightKey);
        }
      })();

      inFlight.set(flightKey, promise);
      return promise;
    },

    invalidate(keyPrefix?: string): void {
      if (!keyPrefix) {
        cache.clear();
        return;
      }
      for (const k of cache.keys()) {
        if (k.startsWith(keyPrefix)) {
          cache.delete(k);
        }
      }
    },

    clear(): void {
      inFlight.clear();
      cache.clear();
    },

    getStats() {
      pruneExpired(Date.now());
      return {
        cachedCount: cache.size,
        inFlightCount: inFlight.size,
      };
    },
  };
}
