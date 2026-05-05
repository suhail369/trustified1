"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const links = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/results", label: "Results" },
  { href: "/for-brands", label: "For Brands" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          padding: "14px var(--gut) 0",
          pointerEvents: "none",
        }}
      >
        <div ref={navRef} style={{ opacity: 0 }}>
          <nav
            style={{
              pointerEvents: "auto",
              background: scrolled ? "rgba(255,255,255,0.96)" : "var(--white)",
              border: "1px solid rgba(11,29,58,.08)",
              borderRadius: "var(--r-pill)",
              boxShadow: scrolled ? "0 2px 24px rgba(11,29,58,.12)" : "var(--shadow-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 8px 8px 22px",
              maxWidth: 1240,
              margin: "0 auto",
              gap: 12,
              backdropFilter: scrolled ? "blur(12px)" : "none",
              transition: "box-shadow .3s, backdrop-filter .3s",
            }}
          >
            <Link
              href="/"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: "-.02em",
                color: "var(--navy-900)",
                display: "flex",
                alignItems: "baseline",
                gap: 2,
              }}
            >
              Trustified<span style={{ color: "var(--teal-500)" }}>.</span>
            </Link>

            {/* Desktop nav */}
            <div
              style={{
                display: "flex",
                gap: 4,
              }}
              className="hidden-mobile"
            >
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "var(--r-pill)",
                    fontWeight: 500,
                    fontSize: 15,
                    color: isActive(l.href) ? "var(--white)" : "var(--ink-2)",
                    background: isActive(l.href) ? "var(--navy-900)" : "transparent",
                    transition: "background .15s, color .15s",
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Link
                href="/results"
                style={{
                  color: "var(--gray-700)",
                  fontSize: 14,
                  padding: "8px 12px",
                  fontWeight: 500,
                }}
                className="hidden-mobile"
              >
                Search database
              </Link>
              <Link href="/app" className="btn btn--dark btn--sm">
                Get the app
              </Link>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                style={{
                  display: "none",
                  padding: 8,
                  borderRadius: 10,
                  background: "var(--gray-100)",
                }}
                className="show-mobile"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  {menuOpen ? (
                    <path d="M4 4l12 12M4 16L16 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  ) : (
                    <>
                      <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 49,
            background: "rgba(11,29,58,.4)",
            backdropFilter: "blur(4px)",
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div
            style={{
              position: "absolute",
              top: 80,
              left: 20,
              right: 20,
              background: "var(--white)",
              borderRadius: "var(--r-xl)",
              padding: 24,
              boxShadow: "var(--shadow-lg)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "14px 16px",
                  borderRadius: "var(--r-md)",
                  fontWeight: 600,
                  fontSize: 16,
                  color: isActive(l.href) ? "var(--teal-700)" : "var(--ink)",
                  background: isActive(l.href) ? "var(--teal-50)" : "transparent",
                  marginBottom: 4,
                }}
              >
                {l.label}
              </Link>
            ))}
            <div style={{ borderTop: "1px solid rgba(11,29,58,.08)", marginTop: 12, paddingTop: 12 }}>
              <Link href="/app" className="btn btn--dark" style={{ width: "100%", justifyContent: "center" }} onClick={() => setMenuOpen(false)}>
                Get the app
              </Link>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
