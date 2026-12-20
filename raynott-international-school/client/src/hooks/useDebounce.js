import { useEffect, useState } from 'react';

// Delays value propagation until typing pauses so search filters avoid extra work.
export const useDebounce = (value, delayMs = 250) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
};
