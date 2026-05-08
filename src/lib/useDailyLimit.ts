import { useState, useCallback } from "react";

const STORAGE_KEY = "aibgr_daily";
export const BASE_LIMIT = 5;
export const BONUS_PER_SHARE = 3;
export type SharePlatform = "whatsapp" | "twitter";

interface DailyRecord {
  date: string; // YYYY-MM-DD
  count: number;
  shared: Partial<Record<SharePlatform, boolean>>;
}

function todayStr() {
  // Return date string in PKT (UTC+5)
  const date = new Date();
  const pktDate = new Date(date.getTime() + 5 * 60 * 60 * 1000);
  return pktDate.toISOString().slice(0, 10);
}

function readRecord(): DailyRecord {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: todayStr(), count: 0, shared: {} };
    const rec = JSON.parse(raw) as DailyRecord;
    if (rec.date !== todayStr()) return { date: todayStr(), count: 0, shared: {} };
    return { ...rec, shared: rec.shared || {} };
  } catch {
    return { date: todayStr(), count: 0, shared: {} };
  }
}

function writeRecord(rec: DailyRecord) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rec));
  } catch {
    // ignore
  }
}

function effectiveLimit(shared: Partial<Record<SharePlatform, boolean>>) {
  const bonusPlatforms = Object.values(shared).filter(Boolean).length;
  return BASE_LIMIT + bonusPlatforms * BONUS_PER_SHARE;
}

export function useDailyLimit() {
  const [record, setRecord] = useState<DailyRecord>(() => readRecord());

  const limit = effectiveLimit(record.shared);
  const remaining = Math.max(0, limit - record.count);
  const isLimitReached = record.count >= limit;

  const increment = useCallback(() => {
    const rec = readRecord();
    const next: DailyRecord = { ...rec, count: rec.count + 1 };
    writeRecord(next);
    setRecord(next);
  }, []);

  const grantBonus = useCallback((platform: SharePlatform) => {
    const rec = readRecord();
    if (rec.shared[platform]) return false; // already granted
    const next: DailyRecord = {
      ...rec,
      shared: { ...rec.shared, [platform]: true },
    };
    writeRecord(next);
    setRecord(next);
    return true;
  }, []);

  return {
    count: record.count,
    remaining,
    isLimitReached,
    limit,
    baseLimit: BASE_LIMIT,
    bonusGranted: record.shared,
    increment,
    grantBonus,
  };
}
