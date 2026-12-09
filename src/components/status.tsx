"use client";
import { useSyncExternalStore } from "react";
import {
  effectiveStatus,
  statuses,
  today,
  type Opportunity,
} from "../modules/opportunities/domain";
const subscribe = (callback: () => void) => {
  window.addEventListener("focus", callback);
  const timer = window.setInterval(callback, 60000);
  return () => {
    window.removeEventListener("focus", callback);
    window.clearInterval(timer);
  };
};
export function LiveStatus({
  item,
  buildDate,
}: {
  item: Opportunity;
  buildDate: string;
}) {
  const date = useSyncExternalStore(subscribe, today, () => buildDate);
  return <span className="badge">{statuses[effectiveStatus(item, date)]}</span>;
}
