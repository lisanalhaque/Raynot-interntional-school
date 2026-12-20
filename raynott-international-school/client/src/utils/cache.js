const memoryCache = new Map();

export const getCachedValue = (key) => {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value;
};

export const setCachedValue = (key, value, ttlMs = 5 * 60 * 1000) => {
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
};
