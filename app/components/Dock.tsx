"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Icon from "./Icon";

export interface DockItem { id: string; label: string; icon: string }

export default function Dock({ items }: { items: DockItem[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = 0;
      items.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) current = i;
      });
      const atEnd = window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? items.length - 1 : current);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className="dock" aria-label="Navigation" style={{ "--i": active } as CSSProperties}>
      <span className="dock-pill" aria-hidden="true" />
      {items.map((n, i) => (
        <a key={n.id} href={`#${n.id}`} aria-current={active === i ? "location" : undefined}>
          <Icon d={n.icon} size={20} />
          <span>{n.label}</span>
        </a>
      ))}
    </nav>
  );
}
