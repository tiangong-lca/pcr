/** Shared build/browser limits, independent of corpus size and legacy transports. */
export const SEARCH_DEMAND_LIMITS = Object.freeze({
  manifestBytes: 512_000, manifestGzipBytes: 96_000,
  fileBytes: 192_000, expandedBytes: 768_000,
  queryFiles: 128, queryBytes: 4_000_000, queryExpandedBytes: 20_000_000,
  queryTerms: 48, queryCharacters: 1024, cacheBytes: 24_000_000,
});
