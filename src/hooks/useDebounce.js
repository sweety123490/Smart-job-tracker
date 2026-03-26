import { useState, useEffect } from 'react';

/**
 * Debounce a value by a given delay (ms)
 * Prevents excessive re-renders on rapid input changes (e.g., search)
 */
const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
