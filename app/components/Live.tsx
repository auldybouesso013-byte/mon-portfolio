"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const everySecond = (notify: () => void) => {
  const id = setInterval(notify, 1000);
  return () => clearInterval(id);
};
const brazzaville = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Africa/Brazzaville", hour: "2-digit", minute: "2-digit",
});

/* Valeurs dépendantes de l'heure : rendues uniquement dans le navigateur. */
export function Year() {
  return useSyncExternalStore(never, () => String(new Date().getFullYear()), () => "");
}

export function Clock() {
  const time = useSyncExternalStore(everySecond, () => brazzaville.format(new Date()), () => "--:--");
  return <span className="clock">{time}</span>;
}
