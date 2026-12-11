import { describe, it, expect, vi, afterEach } from 'vitest';
import { MAX_TIMEOUT_MS, scheduleAfter } from '../scripts/refresh-scheduler';

const REFRESH_720H_MS = 720 * 3600_000;

function mockTimers() {
  const calls: { delay: number; callback: () => void }[] = [];
  const spy = vi.spyOn(globalThis, 'setTimeout').mockImplementation(((
    callback: () => void,
    delay: number,
  ) => {
    calls.push({ delay, callback });
    return { unref: () => {} };
  }) as unknown as typeof setTimeout);
  return { calls, spy };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('scheduleAfter', () => {
  it('schedules short delays with a single timeout', () => {
    const { calls } = mockTimers();
    const callback = vi.fn();
    scheduleAfter(1000, callback);
    expect(calls).toHaveLength(1);
    expect(calls[0].delay).toBe(1000);
    calls[0].callback();
    expect(callback).toHaveBeenCalledOnce();
  });

  it('accepts exactly the Node timeout limit as one timeout', () => {
    const { calls } = mockTimers();
    scheduleAfter(MAX_TIMEOUT_MS, () => {});
    expect(calls).toHaveLength(1);
    expect(calls[0].delay).toBe(MAX_TIMEOUT_MS);
  });

  it('never exceeds the Node timeout limit for the 720h default', () => {
    expect(REFRESH_720H_MS).toBeGreaterThan(MAX_TIMEOUT_MS);
    const { calls } = mockTimers();
    const callback = vi.fn();
    scheduleAfter(REFRESH_720H_MS, callback);
    expect(calls).toHaveLength(1);
    expect(calls[0].delay).toBe(MAX_TIMEOUT_MS);
    // Run the chain: intermediate timeouts reschedule, the last fires.
    let pending = calls[0].callback;
    for (let i = 0; i < 10 && callback.mock.calls.length === 0; i++) {
      const seen = calls.length;
      pending();
      if (callback.mock.calls.length > 0) break;
      expect(calls.length).toBe(seen + 1);
      pending = calls[calls.length - 1].callback;
    }
    expect(callback).toHaveBeenCalledOnce();
    expect(calls.length).toBeGreaterThan(1);
    for (const call of calls) {
      expect(call.delay).toBeLessThanOrEqual(MAX_TIMEOUT_MS);
      expect(call.delay).toBeGreaterThan(1);
    }
    const total = calls.reduce((sum, call) => sum + call.delay, 0);
    expect(total).toBe(REFRESH_720H_MS);
  });

  it('rejects negative and non-finite delays', () => {
    mockTimers();
    for (const delay of [-1, NaN, Infinity]) {
      expect(() => scheduleAfter(delay, () => {})).toThrow(
        'delayMs must be a finite number >= 0',
      );
    }
  });
});
