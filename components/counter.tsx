"use client";

import { useEffect, useRef, useState } from "react";

type CounterProps = {
  to: number;
  duration?: number;
  decimals?: number;
};

export function Counter({ to, duration = 1800, decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let started = false;
    let frame = 0;

    const tick = (start: number, now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const factor = Math.pow(10, decimals);
      setCount(Math.round(eased * to * factor) / factor);
      if (t < 1) {
        frame = requestAnimationFrame((n) => tick(start, n));
      } else {
        setCount(to);
      }
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const start = performance.now();
          frame = requestAnimationFrame((n) => tick(start, n));
        }
      },
      { threshold: 0.4 },
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration, decimals]);

  const formatted = count.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span ref={ref}>{formatted}</span>;
}
