/* -------------------------------------------------------------------------- */
/*                                 Dependencies                               */
/* -------------------------------------------------------------------------- */

import { useState, useEffect, useRef, useCallback } from 'react';

/* -------------------------------------------------------------------------- */
/*                                 interfaces                                */
/* -------------------------------------------------------------------------- */

interface UseCountdownOptions {
  duration: number;
  autoStart?: boolean;
}

interface UseCountdownReturn {
  remaining: number;
  isRunning: boolean;
  start: () => void;
  reset: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                 custom hook                                */
/* -------------------------------------------------------------------------- */
export const useCountdown = ({
  duration,
  autoStart = false,
}: UseCountdownOptions): UseCountdownReturn => {
  const [remaining, setRemaining] = useState(duration);
  const [isRunning, setIsRunning] = useState(autoStart);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = useCallback(() => {
    clear();
    setRemaining(duration);
    setIsRunning(true);
  }, [duration]);

  const reset = useCallback(() => {
    clear();
    setRemaining(duration);
    setIsRunning(false);
  }, [duration]);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clear();
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return clear;
  }, [isRunning]);

  return { remaining, isRunning, start, reset };
};