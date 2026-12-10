"use client";

import { useSyncExternalStore } from "react";

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "2-digit",
  minute: "2-digit",
});

function subscribe(onTick: () => void) {
  const interval = setInterval(onTick, 1000);
  return () => clearInterval(interval);
}

// Snapshot is the current minute, so React only re-renders when it changes.
function getMinute() {
  return Math.floor(Date.now() / 60_000);
}

function getServerMinute() {
  return null;
}

export function SystemClock() {
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);

  if (minute === null) {
    return <span className="font-mono text-sm text-soft-purple">--:--</span>;
  }

  const now = new Date(minute * 60_000);
  return (
    <time
      dateTime={now.toISOString()}
      className="font-mono text-sm text-soft-purple"
    >
      {timeFormat.format(now)}
    </time>
  );
}
