"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** True until the given date, checked in the visitor's browser. */
export function useIsBefore(date: string) {
  return useSyncExternalStore(never, () => Date.now() < Date.parse(date), () => true);
}

/** The BSides Seattle talk stops being "upcoming" when March 2027 ends. */
export const NEXT_TALK_ENDS = "2027-04-01T00:00:00-07:00";
