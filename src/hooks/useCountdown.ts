import { useEffect, useState } from 'react';
import { calculateCountdown, CountdownRemaining } from '../utils/countdown';

export function useCountdown(targetIso: string): CountdownRemaining {
  const [remaining, setRemaining] = useState<CountdownRemaining>(() =>
    calculateCountdown(targetIso)
  );

  useEffect(() => {
    setRemaining(calculateCountdown(targetIso));
    const timer = window.setInterval(() => {
      setRemaining(calculateCountdown(targetIso));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetIso]);

  return remaining;
}
