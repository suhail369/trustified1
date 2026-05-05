"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AppDownload() {
  const heroRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out", delay: 0.2 });
      }

      if (phoneRef.current) {
        gsap.fromTo(phoneRef.current, { y: 40, opacity: 0, rotate: -3 }, {
          y: 0, opacity: 1, rotate: 0, duration: 1.2, ease: "power3.out", delay: 0.4,
        });
        // Floating animation
        gsap.to(phoneRef.current, {
          y: -12, duration: 2.5, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.5,
        });
      }

      document.querySelectorAll(".fade-in").forEach((el) => {
        gsap.fromTo(el, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });

      document.querySelectorAll(".stagger-in").forEach((container) => {
        const items = container.querySelectorAll(":scope > *");
        gsap.fromTo(items, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: container, start: "top 80%" },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Nav />

      {/* HERO */}
      <section ref={heroRef} style={{ background: "var(--navy-900)", padding: "clamp(80px,10vw,120px) 0 0", overflow: "hidden" }}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "end" }} className="hero-grid">
            <div style={{ paddingBottom: "clamp(64px,8vw,100px)" }}>
              <span className="hero-el eyebrow" style={{ color: "var(--teal-100)" }}>Trustified App</span>
              <h1 className="hero-el h1" style={{ color: "var(--white)", marginTop: 16, maxWidth: "16ch" }}>
                Scan. Check.{" "}
                <span style={{ fontStyle: "italic", color: "var(--teal-500)" }}>Shop safe.</span>
              </h1>
              <p className="hero-el lede" style={{ marginTop: 24, color: "rgba(255,255,255,.78)" }}>
                The Trustified app puts India&apos;s largest independent supplement database in your pocket. Scan a barcode, search a product, get a verdict in seconds.
              </p>
              <div className="hero-el" style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
                <a href="#" className="btn btn--white btn--lg" style={{ gap: 12 }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14.4 10.5c0-2.1 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.7-3.2.7-.6 0-1.7-.7-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.4 1 8.5.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.8.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-3.6zM12.4 4c.5-.7.9-1.6.8-2.5-.8.1-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z" fill="currentColor"/></svg>
                  App Store
                </a>
                <a href="#" className="btn btn--primary btn--lg" style={{ gap: 12 }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3.5 2.4L11 10l-7.5 7.6C3 17 2.8 16.5 2.8 16V4c0-.6.3-1.2.7-1.6zM13.1 8.5l1.8-1.8L5 1.2C4.4.9 3.8.8 3.3 1l9.8 7.5zM16 9.3l-1.8 1L16 11.7c.6.4 1 .9 1 1.5s-.4 1.1-1 1.5l-1.8 1.1-2-2 .8-.8L11 11l-7.7 7.8c.5.3 1.1.3 1.6 0l9.9-5.5 1.2-.7c.7-.4 1-.9 1-1.5s-.3-1.2-1-1.8z" fill="currentColor"/></svg>
                  Google Play
                </a>
              </div>
              <div className="hero-el" style={{ display: "flex", gap: 20, marginTop: 28, flexWrap: "wrap" }}>
                {["4.8★ App Store", "4.7★ Google Play", "50K+ downloads"].map((s) => (
                  <span key={s} style={{ fontSize: 13, color: "rgba(255,255,255,.55)", fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            </div>

            {/* Phone mockup */}
            <div style={{ display: "flex", justifyContent: "center", paddingBottom: 0 }}>
              <div ref={phoneRef} style={{
                width: 280, background: "var(--white)", border: "10px solid rgba(255,255,255,.2)",
                borderRadius: 40, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,.5)",
              }}>
                {/* Status bar */}
                <div style={{ background: "var(--navy-900)", padding: "14px 20px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 11, color: "rgba(255,255,255,.7)", fontWeight: 600 }}>9:41</span>
                  <div style={{ width: 80, height: 6, background: "rgba(255,255,255,.15)", borderRadius: 3 }} />
                </div>
                {/* App content */}
                <div style={{ background: "var(--cream)", padding: 20, minHeight: 480 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--navy-900)", marginBottom: 16 }}>
                    Trustified<span style={{ color: "var(--teal-500)" }}>.</span>
                  </div>
                  {/* Search bar */}
                  <div style={{ background: "var(--white)", borderRadius: 12, padding: "10px 14px", display: "flex", gap: 8, alignItems: "center", marginBottom: 20, border: "1px solid rgba(11,29,58,.1)" }}>
                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M17.5 17.5l-4-4m0 0A6.5 6.5 0 1 0 4 13.5a6.5 6.5 0 0 0 9.5 0z" stroke="var(--gray-400)" strokeWidth="1.7" strokeLinecap="round" /></svg>
                    <span style={{ fontSize: 12, color: "var(--gray-500)" }}>Search products...</span>
                  </div>
                  {/* Result cards */}
                  {[
                    { init: "M", name: "Biozyme Whey", brand: "MuscleBlaze", verdict: "pass" },
                    { init: "O", name: "Gold Standard", brand: "Opt. Nutrition", verdict: "gold" },
                    { init: "N", name: "Perform Whey", brand: "Nakpro", verdict: "fail" },
                  ].map((item) => (
                    <div key={item.init} style={{
                      background: "var(--white)", borderRadius: 14, padding: "12px 14px",
                      marginBottom: 10, display: "flex", gap: 10, alignItems: "center",
                      border: "1px solid rgba(11,29,58,.06)",
                    }}>
                      <div style={{
                        width: 36, height: 36, background: item.verdict === "pass" ? "var(--teal-50)" : item.verdict === "fail" ? "#fee2e2" : "#fef3c7",
                        borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center",
                        fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14,
                        color: item.verdict === "pass" ? "var(--teal-700)" : item.verdict === "fail" ? "var(--fail-700)" : "var(--gold-700)",
                      }}>
                        {item.init}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--navy-900)" }}>{item.name}</div>
                        <div style={{ fontSize: 10, color: "var(--gray-500)" }}>{item.brand}</div>
                      </div>
                      <span className={`badge badge--${item.verdict === "pass" ? "soft-pass" : item.verdict === "fail" ? "soft-fail" : "soft-gold"}`} style={{ fontSize: 10, padding: "3px 8px" }}>
                        {item.verdict === "pass" ? "Pass" : item.verdict === "fail" ? "Fail" : "Gold"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">App features</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "20ch" }}>
              Everything you need to shop{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>smarter.</span>
            </h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 56 }}>
            {[
              { icon: "⊕", title: "Instant barcode scan", body: "Point your camera at any supplement barcode and get a verdict in under 2 seconds." },
              { icon: "◎", title: "Full database access", body: "Browse all 200+ tested products, filter by category, brand, or verdict." },
              { icon: "⊞", title: "Lab report PDFs", body: "Download the actual Eurofins lab report for every tested product directly in-app." },
              { icon: "●", title: "Live testing alerts", body: "Get notified when a product in your watchlist gets tested. Be first to know." },
              { icon: "◆", title: "Saved products", body: "Bookmark products you use regularly for quick access before every purchase." },
              { icon: "★", title: "Certified picks", body: "Filter to see only Trustified Certified products — the cleanest on the market." },
            ].map((f) => (
              <div key={f.title} style={{ background: "var(--gray-50)", borderRadius: "var(--r-xl)", padding: "28px 24px", border: "1px solid rgba(11,29,58,.06)" }}>
                <div style={{ fontSize: 24, marginBottom: 16, color: "var(--teal-500)" }}>{f.icon}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: "var(--gray-700)", lineHeight: 1.6, fontSize: 14, margin: 0 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RATINGS */}
      <section className="section block--cream">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <span className="eyebrow">What users say</span>
              <h2 className="h2" style={{ marginTop: 14 }}>Trusted by 50,000+ Indian consumers.</h2>
              <div style={{ display: "flex", gap: 24, marginTop: 36, flexWrap: "wrap" }}>
                {[
                  { store: "App Store", rating: "4.8", reviews: "2,400+ reviews" },
                  { store: "Google Play", rating: "4.7", reviews: "1,800+ reviews" },
                ].map((s) => (
                  <div key={s.store} style={{ background: "var(--white)", borderRadius: "var(--r-lg)", padding: "20px 24px", border: "1px solid rgba(11,29,58,.08)" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 600, color: "var(--navy-900)", lineHeight: 1 }}>{s.rating}</div>
                    <div style={{ fontSize: 13, color: "var(--gray-700)", marginTop: 4 }}>{s.store}</div>
                    <div style={{ fontSize: 12, color: "var(--gray-500)" }}>{s.reviews}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gap: 16 }}>
              {[
                { name: "Arjun R.", text: "Finally an app that doesn't just regurgitate label claims. Scanned my protein powder and downloaded the actual lab PDF. Incredible." },
                { name: "Priya M.", text: "The barcode scanner is instant. Found out my expensive fish oil was failing heavy metal tests. Switched brands the same day." },
                { name: "Rohit S.", text: "As a competitive athlete I need WADA-safe products. The Gold tier filter is exactly what I needed. Nothing else like this in India." },
              ].map((r) => (
                <div key={r.name} style={{ background: "var(--white)", borderRadius: "var(--r-lg)", padding: "20px 22px", border: "1px solid rgba(11,29,58,.08)" }}>
                  <p style={{ fontSize: 14, color: "var(--gray-700)", lineHeight: 1.6, margin: "0 0 12px" }}>&ldquo;{r.text}&rdquo;</p>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy-900)" }}>{r.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QR + FINAL CTA */}
      <section className="section block--navy">
        <div className="wrap" style={{ textAlign: "center" }}>
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Download now</span>
            <h2 className="h2" style={{ color: "var(--white)", marginTop: 14 }}>Your supplement shelf, decoded.</h2>
            <p className="lede" style={{ color: "rgba(255,255,255,.78)", marginTop: 18, marginLeft: "auto", marginRight: "auto" }}>
              Free forever. 200+ products. Every lab report public.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
              <a href="#" className="btn btn--white btn--lg">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14.4 10.5c0-2.1 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.7-3.2.7-.6 0-1.7-.7-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.4 1 8.5.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7s1.6.7 2.8.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3-.1 0-2-.8-2-3.6zM12.4 4c.5-.7.9-1.6.8-2.5-.8.1-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.4.9.1 1.8-.4 2.4-1.1z" fill="currentColor"/></svg>
                Download on App Store
              </a>
              <a href="#" className="btn btn--primary btn--lg">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3.5 2.4L11 10l-7.5 7.6C3 17 2.8 16.5 2.8 16V4c0-.6.3-1.2.7-1.6zM13.1 8.5l1.8-1.8L5 1.2C4.4.9 3.8.8 3.3 1l9.8 7.5zM16 9.3l-1.8 1L16 11.7c.6.4 1 .9 1 1.5s-.4 1.1-1 1.5l-1.8 1.1-2-2 .8-.8L11 11l-7.7 7.8c.5.3 1.1.3 1.6 0l9.9-5.5 1.2-.7c.7-.4 1-.9 1-1.5s-.3-1.2-1-1.8z" fill="currentColor"/></svg>
                Get it on Google Play
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .stagger-in { grid-template-columns: 1fr 1fr !important; }
          .fade-in > div[style*="grid-template-columns: \"1fr 1fr\""] { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) { .stagger-in { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
