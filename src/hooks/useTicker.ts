import { useEffect, useState } from 'react';

export function useTicker(base: number, variance: number, ms = 3000): number {
  const [value, setValue] = useState(base);

  useEffect(() => {
    const t = setInterval(() => {
      setValue(base + Math.floor(Math.random() * variance));
    }, ms);
    return () => clearInterval(t);
  }, [base, variance, ms]);

  return value;
}
