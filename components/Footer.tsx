"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const bigmarkRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!bigmarkRef.current) return;
    gsap.fromTo(
      bigmarkRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: bigmarkRef.current,
          start: "top 90%",
        },
      }
    );
  }, []);

  return (
    <footer style={{ background: "var(--navy-900)", color: "rgba(255,255,255,.78)", padding: "80px 0 0" }}>
      <div className="wrap">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr repeat(4, 1fr)",
            gap: 48,
            paddingBottom: 64,
          }}
          className="footer-cols"
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--white)",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-.02em",
                marginBottom: 12,
              }}
            >
              Trustified<span style={{ color: "var(--teal-500)" }}>.</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 20, maxWidth: "28ch" }}>
              India&apos;s only 100% blind supplement testing database. No brand influence, ever.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <a
                href="#"
                style={{
                  width: 36,
                  height: 36,
                  background: "rgba(255,255,255,.1)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background .15s",
                }}
                aria-label="YouTube"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M15.6 4.1a2 2 0 0 0-1.4-1.4C12.9 2.3 8 2.3 8 2.3s-4.9 0-6.2.4A2 2 0 0 0 .4 4.1C0 5.4 0 8 0 8s0 2.6.4 3.9A2 2 0 0 0 1.8 13.3C3.1 13.7 8 13.7 8 13.7s4.9 0 6.2-.4a2 2 0 0 0 1.4-1.4C16 10.6 16 8 16 8s0-2.6-.4-3.9zM6.4 10.4V5.6L10.6 8l-4.2 2.4z" />
                </svg>
              </a>
              <a
                href="#"
                style={{
                  width: 36,
                  height: 36,
                  background: "rgba(255,255,255,.1)",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background .15s",
                }}
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C5.8 0 5.6 0 4.7 0 3.8 0 3.2.2 2.7.4 2.1.6 1.7 1 1.3 1.4.9 1.8.6 2.2.4 2.8.2 3.3 0 3.9 0 4.8 0 5.7 0 5.9 0 8s0 2.3 0 3.2c0 .9.2 1.5.4 2 .2.6.6 1 1 1.4.4.4.8.7 1.4.9.5.2 1.1.4 2 .4.9 0 1.1 0 3.2 0s2.3 0 3.2 0c.9 0 1.5-.2 2-.4.6-.2 1-.5 1.4-.9.4-.4.7-.8.9-1.4.2-.5.4-1.1.4-2 0-.9 0-1.1 0-3.2s0-2.3 0-3.2c0-.9-.2-1.5-.4-2-.2-.6-.5-1-.9-1.4C13.8.9 13.4.6 12.8.4 12.3.2 11.7 0 10.8 0 9.9 0 9.7 0 7.6 0H8zm0 1.4c2.1 0 2.3 0 3.1 0 .8 0 1.2.2 1.5.3.4.1.6.3.9.6.3.3.5.5.6.9.1.3.2.7.3 1.5 0 .8 0 1 0 3.1s0 2.3 0 3.1c0 .8-.2 1.2-.3 1.5-.1.4-.3.7-.6.9-.3.3-.5.5-.9.6-.3.1-.7.2-1.5.3-.8 0-1 0-3.1 0s-2.3 0-3.1 0c-.8 0-1.2-.2-1.5-.3-.4-.1-.7-.3-.9-.6-.3-.3-.5-.5-.6-.9-.1-.3-.2-.7-.3-1.5C1.4 10.3 1.4 10 1.4 8s0-2.3 0-3.1c0-.8.2-1.2.3-1.5.1-.4.3-.7.6-.9.3-.3.5-.5.9-.6.3-.1.7-.2 1.5-.3C5.5 1.4 5.7 1.4 8 1.4zm0 2.3a4.3 4.3 0 1 0 0 8.6A4.3 4.3 0 0 0 8 3.7zm0 7.1A2.8 2.8 0 1 1 8 5.2a2.8 2.8 0 0 1 0 5.6zm4.4-7.3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                </svg>
              </a>
            </div>
          </div>

          {[
            {
              title: "Database",
              links: [
                { label: "All Results", href: "/results" },
                { label: "Protein Powder", href: "/results?category=protein" },
                { label: "Creatine", href: "/results?category=creatine" },
                { label: "Honey", href: "/results?category=honey" },
                { label: "Fish Oil", href: "/results?category=fish-oil" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "How It Works", href: "/how-it-works" },
                { label: "About", href: "/about" },
                { label: "For Brands", href: "/for-brands" },
                { label: "App Download", href: "/app" },
              ],
            },
            {
              title: "Resources",
              links: [
                { label: "Methodology", href: "/how-it-works" },
                { label: "Lab Partner", href: "/how-it-works#lab" },
                { label: "Testing Levels", href: "/how-it-works#testing" },
                { label: "Categories", href: "/results" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Disclaimer", href: "/about#disclaimer" },
                { label: "Challenge a Result", href: "/for-brands#challenge" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h5
                style={{
                  color: "var(--white)",
                  fontSize: 12,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  margin: "0 0 16px",
                  fontWeight: 700,
                }}
              >
                {col.title}
              </h5>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10, fontSize: 14 }}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} style={{ color: "rgba(255,255,255,.78)", transition: "color .15s" }}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Big mark */}
        <div style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,.06)", paddingTop: 40 }}>
          <span ref={bigmarkRef} className="bigmark" style={{ opacity: 0 }}>
            Trustified<span style={{ color: "var(--teal-500)" }}>.</span>
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "24px 0 40px",
            borderTop: "1px solid rgba(255,255,255,.1)",
            marginTop: 0,
            fontSize: 13,
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <span>© 2026 Trustified. All rights reserved.</span>
          <span style={{ color: "rgba(255,255,255,.5)" }}>
            Independent. Transparent. Non-negotiable.
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .footer-cols { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 600px) {
          .footer-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
