"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/paths", label: "Paths" },
  { href: "/courses", label: "Courses" },
  { href: "/practice", label: "Practice" },
  { href: "/courses?category=Programming+Languages", label: "Languages" },
  { href: "/courses?category=Web+Development", label: "Web" },
  { href: "/courses?category=Computer+Science", label: "CS" },
  { href: "/playground", label: "Playground" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            {"</>"}
          </span>
          <span>
            Code<span className="brand-accent">Shelf</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <form className="header-search" action="/courses" method="get" role="search">
          <input
            type="search"
            name="q"
            placeholder="Search"
            aria-label="Search courses"
          />
          <button type="submit" aria-label="Search">
            <span aria-hidden="true">⌕</span>
          </button>
        </form>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/courses" className="btn btn-sm btn-dark header-cta">
            Start learning
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav" id="mobile-nav">
          <div className="shell">
            <nav aria-label="Main, mobile">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={isActive(link.href) ? "active" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <form action="/courses" method="get" role="search">
              <input
                type="search"
                name="q"
                placeholder="Search courses"
                aria-label="Search courses"
              />
              <button type="submit" className="btn btn-sm btn-primary">
                Search
              </button>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
