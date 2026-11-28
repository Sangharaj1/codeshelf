"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/paths", label: "Paths" },
  { href: "/courses", label: "Courses" },
  { href: "/courses?category=Programming+Languages", label: "Languages" },
  { href: "/courses?category=Web+Development", label: "Web" },
  { href: "/courses?category=Computer+Science", label: "CS" },
];

export function SiteHeader() {
  const pathname = usePathname();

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
              className={
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`))
                  ? "active"
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/#library" className="btn btn-sm btn-dark">
            Start learning
          </Link>
        </div>
      </div>
    </header>
  );
}
