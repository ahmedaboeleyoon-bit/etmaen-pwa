import { useEffect, useState } from 'react';

/**
 * Debounces a rapidly changing value (default 150ms) so search filtering over
 * large datasets (e.g. 27,617 Egyptian drugs) stays silky-smooth at 60fps.
 * Resets immediately when cleared to an empty string for instant clear feedback.
 */
export function useDebouncedValue<T>(value: T, delayMs = 150): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    if (typeof value === 'string' && value.trim() === '') {
      setDebounced(value);
      return;
    }
    const timer = window.setTimeout(() => {
      setDebounced(value);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
