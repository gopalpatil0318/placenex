"use client";

import { useEffect, useState } from "react";

interface SidebarItem {
  id: string;
  title: string;
}

interface FeatureSidebarProps {
  items: readonly SidebarItem[];
}

export default function FeatureSidebar({ items }: Readonly<FeatureSidebarProps>) {
  const [active, setActive] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
        threshold: [0, 0.25, 0.5, 1],
      },
    );

    const elements = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [items]);

  const handleClick =
    (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        setActive(id);
      }
    };

  return (
    <aside className="hidden lg:block">
      <nav className="relative sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-4 table-scroll">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          On this page
        </p>
        <ul className="space-y-1 border-l border-slate-200">
          {items.map((item, i) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={handleClick(item.id)}
                  className={`-ml-px flex items-start gap-2 border-l-2 py-2 pl-4 text-sm transition-colors ${
                    isActive
                      ? "border-indigo-500 font-semibold text-indigo-600"
                      : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <span className="mt-px text-[11px] font-semibold tabular-nums text-slate-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
