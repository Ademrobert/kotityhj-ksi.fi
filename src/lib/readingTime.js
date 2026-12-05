/** Estimated reading time from a content-collection entry's raw markdown
 *  body (available as `entry.body` before rendering), at ~200 words/min —
 *  a small, honest polish detail (not an exact figure) for blog cards and
 *  post pages. */
export function estimateReadingMinutes(body) {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
