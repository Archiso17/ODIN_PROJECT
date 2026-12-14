"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/content";

export function Nav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive("#" + entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="nav__inner">
        <a className="brand" href="#top" aria-label={`${profile.name}, home`}>
          <span className="brand__mark">BK</span>
          <span className="brand__text">
            bikash<span className="brand__slash">/</span>kunwar
          </span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={active === item.href ? "is-active" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--sm btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
