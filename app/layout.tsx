import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { ProgressTools } from "@/components/ProgressTools";

export const metadata: Metadata = {
  title: {
    default: "CodeShelf — Self-paced technical courses",
    template: "%s · CodeShelf",
  },
  description:
    "A free, structured library of programming languages, web development, computer science and database courses. Study at your own pace with notes, examples and exercises.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="codeshelf:theme",s=localStorage.getItem(k);var t=(s==="light"||s==="dark")?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t;}catch(e){}try{if(window.IntersectionObserver&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.anim="on";}}catch(e){}})();`,
          }}
        />
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div>
              <p className="footer-brand">CodeShelf</p>
              <p className="footer-note">
                Open study material for anyone learning to build software.
              </p>
            </div>
            <div className="footer-side">
              <ProgressTools />
              <nav className="footer-links" aria-label="Footer">
                <Link href="/paths">Learning paths</Link>
                <Link href="/courses">All courses</Link>
                <Link href="/courses?level=Beginner">Start here</Link>
                <Link href="/courses/sql">Databases</Link>
                <Link href="/courses/dsa">Algorithms</Link>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
