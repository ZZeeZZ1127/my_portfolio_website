"use client";

import { useSyncExternalStore } from "react";

const LATITUDE = (47.61 * Math.PI) / 180;
const LONGITUDE = -122.33;

const clock = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit" });

export type Sky = "dawn" | "day" | "dusk" | "night";

/** Where the sun is over Seattle, worked out from the date alone (NOAA's approximation). */
export function seattleSky(now: number) {
  const date = new Date(now);
  const minutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const day = (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - Date.UTC(date.getUTCFullYear(), 0, 1)) / 864e5;
  const g = ((2 * Math.PI) / 365) * (day + (minutes / 60 - 12) / 24);
  const equation = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const tilt = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g);

  // Degrees from solar noon: negative in the morning.
  const angle = ((((minutes + equation + 4 * LONGITUDE) / 4) % 360) + 360) % 360 - 180;
  const height =
    (Math.asin(Math.sin(LATITUDE) * Math.sin(tilt) + Math.cos(LATITUDE) * Math.cos(tilt) * Math.cos((angle * Math.PI) / 180)) * 180) / Math.PI;
  const halfDay = (Math.acos(-Math.tan(LATITUDE) * Math.tan(tilt)) * 180) / Math.PI;

  const sky: Sky = height > 6 ? "day" : height < -6 ? "night" : angle < 0 ? "dawn" : "dusk";
  // How far the sun, or after dark the moon, has crossed the window.
  const across = Math.abs(angle) <= halfDay ? (angle / halfDay + 1) / 2 : (((angle + 360) % 360) - halfDay) / (360 - 2 * halfDay);
  return { sky, across: Math.min(1, Math.max(0, across)) };
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 15_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function snapshot() {
  const now = Date.now();
  const { sky, across } = seattleSky(now);
  return `${sky}|${across.toFixed(2)}|${clock.format(now)}`;
}

export function useSeattle() {
  const [sky, across, time] = useSyncExternalStore(subscribe, snapshot, () => "day|0.75|").split("|");
  return { sky: sky as Sky, across: Number(across), time };
}
