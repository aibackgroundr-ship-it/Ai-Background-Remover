import { useEffect, useRef, useState } from "react";

function useCountUp(target: number | null, duration = 1200) {
  const [display, setDisplay] = useState<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const fromRef = useRef<number>(0);

  useEffect(() => {
    if (target === null) return;
    const from = display ?? Math.max(0, target - 60);
    fromRef.current = from;
    startRef.current = null;

    const tick = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(fromRef.current + (target - fromRef.current) * ease);
      setDisplay(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return display;
}

function fmt(n: number) {
  return n.toLocaleString("en-US");
}

interface Props {
  total: number | null;
  today: number | null;
}

export default function StatsBanner({ total, today }: Props) {
  const animTotal = useCountUp(total);
  const animToday = useCountUp(today, 900);

  if (total === null) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 text-sm mt-6">
      <div className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur border border-white/60 shadow-sm px-4 py-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
        </span>
        <span className="font-semibold text-foreground tabular-nums">
          {animTotal !== null ? fmt(animTotal) : "—"}
        </span>
        <span className="text-muted-foreground">backgrounds removed</span>
      </div>

      {today !== null && today > 0 && (
        <div className="inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur border border-white/60 shadow-sm px-4 py-2">
          <span className="font-semibold text-foreground tabular-nums">
            {animToday !== null ? fmt(animToday) : "—"}
          </span>
          <span className="text-muted-foreground">today</span>
        </div>
      )}
    </div>
  );
}
