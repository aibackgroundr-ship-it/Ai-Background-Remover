import { useState, useEffect, useCallback } from "react";

interface Stats {
  total: number;
  today: number;
}

const BASE = import.meta.env.BASE_URL?.replace(/\/$/, "") ?? "";

export function useStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  const fetch_ = useCallback(async () => {
    try {
      const res = await fetch(`${BASE}/api/stats`);
      if (!res.ok) return;
      const data = (await res.json()) as Stats;
      setStats(data);
    } catch {
      // silently ignore — stats are cosmetic
    }
  }, []);

  useEffect(() => {
    fetch_();
    const id = setInterval(fetch_, 30_000);
    return () => clearInterval(id);
  }, [fetch_]);

  const increment = useCallback(async () => {
    try {
      const res = await fetch(`${BASE}/api/stats/increment`, { method: "POST" });
      if (!res.ok) return;
      const data = (await res.json()) as Stats;
      setStats(data);
    } catch {
      // silently ignore
    }
  }, []);

  return { stats, increment };
}
