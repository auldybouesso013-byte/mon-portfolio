"use client";

import type { MouseEvent } from "react";
import Icon from "./Icon";

/* Le nouveau thème s'ouvre en cercle depuis le bouton. */
function changeTheme(e: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const apply = () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("auldy-theme", next); } catch {}
  };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !document.startViewTransition) return apply();

  const r = e.currentTarget.getBoundingClientRect();
  root.style.setProperty("--cx", `${r.left + r.width / 2}px`);
  root.style.setProperty("--cy", `${r.top + r.height / 2}px`);
  root.dataset.flip = "";
  document.startViewTransition(apply).finished.finally(() => {
    delete root.dataset.flip;
  });
}

export default function ThemeToggle() {
  return (
    <button className="btn ghost round theme-toggle" type="button" onClick={changeTheme} aria-label="Changer de thème">
      <Icon d="M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3" />
      <Icon d="M20 14A8 8 0 1110 4a7 7 0 0010 10z" />
    </button>
  );
}
