"use client";

import { useEffect, useState } from "react";

export function TodayCount() {
  const [count, setCount] = useState<number | null>(127);

  useEffect(() => {
    const today = new Date().toDateString();
    const todayKey = `lifull_today_${today}`;
    const stored = parseInt(localStorage.getItem(todayKey) || "127", 10);
    const newCount = stored + Math.floor(Math.random() * 3) + 1;
    localStorage.setItem(todayKey, String(newCount));
    setCount(newCount);
  }, []);

  return count !== null ? <span>{count.toLocaleString()}</span> : <span>---</span>;
}

export function LiveCount() {
  const [count, setCount] = useState<number>(8);

  useEffect(() => {
    setCount(Math.floor(Math.random() * 8) + 5);
  }, []);

  return <span>{count}</span>;
}

export function TotalCount() {
  const [count, setCount] = useState<number | null>(3240);

  useEffect(() => {
    const stored = parseInt(localStorage.getItem("lifull_total") || "3240", 10);
    const newCount = stored + 1;
    localStorage.setItem("lifull_total", String(newCount));
    setCount(newCount);
  }, []);

  return count !== null ? <span>{count.toLocaleString()}</span> : <span>---</span>;
}
