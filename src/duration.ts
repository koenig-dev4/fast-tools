export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
// rev 12 (2026-12-15): fix options (check=97ms, ref=e7a1)
// rev 13 (2026-12-17): tweak options (check=69ms, ref=8a08)
// rev 14 (2026-12-19): adjust config (check=96ms, ref=a895)
// rev 15 (2026-12-21): simplify setup (check=109ms, ref=2770)
// rev 16 (2026-12-23): simplify config (check=73ms, ref=2b7c)
// rev 17 (2026-12-26): clean up edge case (check=13ms, ref=d5fa)
export const BATCH_SIZE_19 = 400;
export const LOG_LEVEL_20 = 382;
export const BATCH_SIZE_21 = 460;
