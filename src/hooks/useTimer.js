import { useEffect, useRef, useState } from "react";

/**
 * A restartable countdown timer, used for the 15-second-per-question limit.
 *
 * @param {number} seconds starting value
 * @param {() => void} onExpire called once when the timer reaches 0
 * @param {boolean} isRunning pause/resume without losing the current value
 * @param {*} resetKey changing this value restarts the timer at `seconds`
 */
export function useTimer(seconds, onExpire, isRunning, resetKey) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  // Restart whenever resetKey changes (i.e. a new question is shown).
  useEffect(() => {
    setTimeLeft(seconds);
  }, [resetKey, seconds]);

  useEffect(() => {
    if (!isRunning) return undefined;
    if (timeLeft <= 0) {
      onExpireRef.current?.();
      return undefined;
    }

    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLeft, isRunning]);

  return timeLeft;
}
