import { useEffect, useRef } from 'react';
import type { CompletedRun } from '../workers/pool';
import { startRun } from '../workers/pool';
import { makeRunRequest } from '../config/config';
import type { RunnableScenario, ScenarioConfig } from '../model/types';

// Reruns variants of a completed run on the same seed, so every variant sees
// the same market paths. Cancel (or unmounting) stops the run in flight.
export function useRerun(run: CompletedRun) {
  const cancelRef = useRef<(() => void) | null>(null);
  useEffect(() => () => cancelRef.current?.(), []);
  const cancel = () => cancelRef.current?.();
  const evaluate = async (variant: ScenarioConfig): Promise<number> => {
    // Variants derive from an already-runnable scenario; only the varied
    // knob changes, so no revalidation is needed.
    const request = makeRunRequest(
      variant as unknown as RunnableScenario,
      run.references,
    );
    const handle = startRun(request, run.references, () => {});
    cancelRef.current = handle.cancel;
    try {
      const completed = await handle.promise;
      return completed.aggregate.success_probability;
    } finally {
      if (cancelRef.current === handle.cancel) cancelRef.current = null;
    }
  };
  return { evaluate, cancel };
}
