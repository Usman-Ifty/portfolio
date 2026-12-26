"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiOutlineBars3, HiOutlineMoon, HiOutlineSun, HiOutlineXMark } from "react-icons/hi2";

const links = [
  ["Work", "work"],
  ["iOS", "apps"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Credentials", "credentials"],
  ["Contact", "contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();

  // Highlights the section currently in the middle of the screen.
  useEffect(() => {
    setActive("");
    if (pathname !== "/") return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const el of document.querySelectorAll("main section[id]")) seen.observe(el);
    return () => seen.disconnect();
  }, [pathname]);

  // The phone shortcut bar appears once the first screen's own buttons have scrolled away.
  useEffect(() => {
    const update = () => {
      document.documentElement.toggleAttribute("data-scrolled", scrollY > 420);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="progress" aria-hidden />
      <div className="wrap header-row">
        <Link href="/" className="brand" onClick={close}>
          <span className="mark" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          Usman Awan
        </Link>
        <nav id="site-nav" aria-label="Sections" className={open ? "nav open" : "nav"}>
          {links.map(([label, id]) => (
            <Link key={id} href={`/#${id}`} onClick={close} aria-current={active === id ? "location" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme">
            <HiOutlineSun className="only-dark" aria-hidden />
            <HiOutlineMoon className="only-light" aria-hidden />
          </button>
          <Link href="/#cv" className="btn primary small" onClick={close}>
            CV
          </Link>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label="Menu"
          >
            {open ? <HiOutlineXMark aria-hidden /> : <HiOutlineBars3 aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
