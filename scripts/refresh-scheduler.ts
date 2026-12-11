/** Schedule long delays without overflowing Node's 32-bit setTimeout limit. */
export const MAX_TIMEOUT_MS = 2_147_483_647;

/** Like setTimeout, but chains capped timeouts so any finite delay works. */
export function scheduleAfter(delayMs: number, callback: () => void): void {
  if (!Number.isFinite(delayMs) || delayMs < 0)
    throw new Error('delayMs must be a finite number >= 0');
  if (delayMs <= MAX_TIMEOUT_MS) {
    setTimeout(callback, delayMs).unref();
    return;
  }
  setTimeout(
    () => scheduleAfter(delayMs - MAX_TIMEOUT_MS, callback),
    MAX_TIMEOUT_MS,
  ).unref();
}
