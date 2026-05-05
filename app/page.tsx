"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RESULTS = [
  { brand: "MuscleBlaze", cat: "Protein Powder", title: "Biozyme Performance Whey", date: "Mar 2026", id: "B-2026-031", verdict: "pass", bg: "var(--cream)" },
  { brand: "Optimum Nutrition", cat: "Whey", title: "Gold Standard 100% Whey", date: "Feb 2026", id: "B-2026-018", verdict: "gold", bg: "var(--sand)" },
  { brand: "Dabur", cat: "Honey", title: "Dabur 100% Pure Honey", date: "Feb 2026", id: "B-2026-014", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "Nakpro", cat: "Protein Powder", title: "Nakpro Perform Whey Protein", date: "Jan 2026", id: "B-2026-009", verdict: "fail", bg: "#fee2e2" },
  { brand: "Creapure", cat: "Creatine", title: "Creapure Creatine Monohydrate", date: "Jan 2026", id: "B-2026-005", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "HealthKart", cat: "Fish Oil", title: "HK Vitals Omega-3 Fish Oil", date: "Dec 2025", id: "B-2025-204", verdict: "fail", bg: "var(--cream)" },
];

const CATS = [
  { icon: "🥛", name: "Protein Powder", count: "68 tested", slug: "protein" },
  { icon: "⬡", name: "Creatine", count: "22 tested", slug: "creatine" },
  { icon: "🍯", name: "Honey", count: "31 tested", slug: "honey" },
  { icon: "⊕", name: "Vitamins", count: "19 tested", slug: "vitamins" },
  { icon: "⌬", name: "Fish Oil", count: "14 tested", slug: "fish-oil" },
  { icon: "⌖", name: "BCAA / EAA", count: "9 tested", slug: "bcaa" },
  { icon: "◐", name: "Nut Butters", count: "11 tested", slug: "nut-butters" },
  { icon: "▭", name: "Protein Bars", count: "8 tested", slug: "protein-bars" },
  { icon: "⊞", name: "Mass Gainer", count: "7 tested", slug: "mass-gainer" },
  { icon: "◆", name: "Shilajit", count: "6 tested", slug: "shilajit" },
  { icon: "▣", name: "Dark Chocolate", count: "5 tested", slug: "dark-chocolate" },
  { icon: "⊟", name: "Cereals", count: "3 tested", slug: "cereals" },
];

function VerdictBadge({ v }: { v: string }) {
  const cls = v === "pass" ? "badge--pass" : v === "fail" ? "badge--fail" : "badge--gold";
  const label = v === "pass" ? "Pass" : v === "fail" ? "Fail" : "Gold";
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function Home() {
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const catsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        const els = heroTextRef.current.querySelectorAll(".hero-animate");
        gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out", delay: 0.3 });
      }

      if (heroVisualRef.current) {
        gsap.fromTo(heroVisualRef.current, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 });
        const minis = heroVisualRef.current.querySelectorAll(".mini-result");
        gsap.fromTo(minis, { x: 20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: "power2.out", delay: 0.8 });
      }

      if (statsRef.current) {
        const statNums = statsRef.current.querySelectorAll(".stat-num");
        const targets = [200, 28, 42, 100];
        const suffixes = ["+", "+", "%", "%"];
        statNums.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: targets[i], duration: 1.6, ease: "power2.out",
                onUpdate: () => { el.textContent = Math.round(obj.val) + suffixes[i]; },
              });
              gsap.fromTo(el.closest("div[data-stat]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.1, ease: "power2.out" });
            },
          });
        });
      }

      if (processRef.current) {
        gsap.fromTo(processRef.current.querySelectorAll(".step-card"), { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: processRef.current, start: "top 75%" },
        });
      }

      if (resultsRef.current) {
        gsap.fromTo(resultsRef.current.querySelectorAll(".result-card"), { y: 50, opacity: 0, scale: 0.97 }, {
          y: 0, opacity: 1, scale: 1, stagger: 0.08, duration: 0.65, ease: "power3.out",
          scrollTrigger: { trigger: resultsRef.current, start: "top 78%" },
        });
      }

      if (catsRef.current) {
        gsap.fromTo(catsRef.current.querySelectorAll(".cat-tile"), { scale: 0.9, opacity: 0 }, {
          scale: 1, opacity: 1, stagger: 0.05, duration: 0.5, ease: "back.out(1.4)",
          scrollTrigger: { trigger: catsRef.current, start: "top 80%" },
        });
      }

      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current.querySelectorAll(".pitch-card"), { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.18, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 80%" },
        });
      }

      document.querySelectorAll(".section-head").forEach((el) => {
        gsap.fromTo(el, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Nav />

      {/* HERO */}
      <section style={{ background: "var(--cream)", paddingTop: 32 }}>
        <div className="wrap" style={{ paddingTop: "clamp(40px,6vw,80px)", paddingBottom: "clamp(64px,8vw,120px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 40, alignItems: "end" }} className="hero-grid">
            <div ref={heroTextRef}>
              <span className="hero-animate" style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "8px 14px 8px 8px", background: "var(--white)",
                borderRadius: "var(--r-pill)", fontSize: 13, fontWeight: 500,
                color: "var(--ink-2)", border: "1px solid rgba(11,29,58,.08)", marginBottom: 24,
              }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--pass)", display: "inline-block", boxShadow: "0 0 0 4px rgba(16,185,129,.18)" }} />
                Now testing — Whey, creatine &amp; honey · 2026 batch
              </span>

              <h1 className="hero-animate" style={{
                fontFamily: "var(--font-display)", fontWeight: 600,
                fontSize: "clamp(56px,9vw,132px)", lineHeight: .92,
                letterSpacing: "-.035em", margin: "0 0 0",
              }}>
                Is your supplement{" "}
                <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>actually</span>{" "}
                safe?
              </h1>

              <p className="hero-animate lede" style={{ marginTop: 28, marginBottom: 36 }}>
                Search India&apos;s largest independent supplement testing database. Every product blind-tested against FSSAI limits — no free samples, no brand influence, ever.
              </p>

              <div className="hero-animate search" style={{ maxWidth: 720 }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: "var(--gray-500)", flexShrink: 0 }}>
                  <path d="M17.5 17.5l-4-4m0 0A6.5 6.5 0 1 0 4 13.5a6.5 6.5 0 0 0 9.5 0z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <input type="text" placeholder="Search a product, brand, or category — try 'MuscleBlaze'" aria-label="Search products" />
                <Link href="/results" className="btn btn--dark">Search</Link>
              </div>

              <div className="hero-animate" style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", marginTop: 22, fontSize: 13, color: "var(--gray-700)" }}>
                <span><strong style={{ color: "var(--navy-900)" }}>200+</strong> products tested</span>
                <span><strong style={{ color: "var(--navy-900)" }}>28</strong> brands</span>
                <span><strong style={{ color: "var(--navy-900)" }}>42%</strong> failure rate</span>
                <span>Lab partner: <strong style={{ color: "var(--navy-900)" }}>Eurofins</strong></span>
              </div>
            </div>

            <aside ref={heroVisualRef} aria-label="Latest results preview" style={{
              position: "relative", background: "var(--navy-900)",
              borderRadius: "var(--r-xl)", padding: "36px 36px 28px",
              color: "var(--white)", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", inset: "auto -40px -120px auto",
                width: 280, height: 280, background: "var(--teal-500)",
                borderRadius: "50%", opacity: .9,
              }} />
              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600,
                margin: "0 0 18px", letterSpacing: "-.01em", color: "var(--white)", position: "relative", zIndex: 1,
              }}>
                Just published
              </h3>
              <div style={{ display: "grid", gap: 12, position: "relative", zIndex: 1 }}>
                {[
                  { init: "M", name: "Biozyme Performance Whey", brand: "MuscleBlaze · Protein Powder", verdict: "pass", bg: "linear-gradient(135deg,var(--teal-100),var(--teal-50))" },
                  { init: "O", name: "Gold Standard 100% Whey", brand: "Optimum Nutrition", verdict: "gold", bg: "linear-gradient(135deg,#fde68a,#fcd34d)" },
                  { init: "N", name: "Nakpro Perform Whey", brand: "Nakpro · Protein Powder", verdict: "fail", bg: "linear-gradient(135deg,#fecaca,#fca5a5)" },
                ].map((item) => (
                  <div key={item.init} className="mini-result" style={{
                    display: "grid", gridTemplateColumns: "56px 1fr auto", gap: 14,
                    alignItems: "center", padding: 14,
                    background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)",
                    borderRadius: "var(--r-md)", backdropFilter: "blur(6px)",
                  }}>
                    <div style={{
                      width: 56, height: 56, background: item.bg,
                      borderRadius: 12, display: "flex", alignItems: "center",
                      justifyContent: "center", color: "var(--navy-900)",
                      fontWeight: 700, fontFamily: "var(--font-display)", fontSize: 20,
                    }}>
                      {item.init}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: "var(--white)" }}>{item.name}</div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,.65)" }}>{item.brand}</div>
                    </div>
                    <VerdictBadge v={item.verdict} />
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section block--white" ref={statsRef}>
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, marginBottom: 48, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow">By the numbers</span>
              <h2 className="h2" style={{ marginTop: 14, maxWidth: "24ch" }}>Receipts, not promises.</h2>
            </div>
            <p className="lede" style={{ maxWidth: "38ch" }}>Every figure below is verifiable on a public lab report — and on YouTube, frame-by-frame.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="stats-grid">
            {[
              { n: 200, s: "+", label: "Products blind-tested since 2024" },
              { n: 28, s: "+", label: "Brands in our public database" },
              { n: 42, s: "%", label: "Of products that failed at least one parameter" },
              { n: 100, s: "%", label: "Of results published — pass or fail" },
            ].map((stat, i) => (
              <div key={i} data-stat="true" style={{
                background: "var(--white)", borderRadius: "var(--r-lg)",
                padding: "28px 24px", border: "1px solid rgba(11,29,58,.08)",
              }}>
                <div style={{
                  fontFamily: "var(--font-display)", fontWeight: 600,
                  fontSize: "clamp(48px,5vw,72px)", lineHeight: 1,
                  letterSpacing: "-.02em", color: "var(--navy-900)",
                }}>
                  <span className="stat-num">{stat.n}{stat.s}</span>
                </div>
                <div style={{ marginTop: 12, fontSize: 13, color: "var(--gray-700)", lineHeight: 1.4 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section block--cream" ref={processRef}>
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, marginBottom: 56, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow">How blind testing works</span>
              <h2 className="h2" style={{ marginTop: 14, maxWidth: "24ch" }}>
                No free samples. No brand calls.{" "}
                <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>No shortcuts.</span>
              </h2>
            </div>
            <Link href="/how-it-works" className="btn btn--ghost-dark">Read the full methodology →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="process-grid">
            {[
              { n: "01", title: "We buy it ourselves", body: "Anonymously, from the same Amazon, Flipkart and retail shelves a consumer would. Brands never know.", accent: false },
              { n: "02", title: "We record everything", body: "From purchase to seal, the full chain of custody is filmed and published on YouTube.", accent: false },
              { n: "03", title: "Sealed → Eurofins lab", body: "Tamper-proof packaging goes to NABL-accredited Eurofins. Tested under ISO/IEC 17025.", accent: false },
              { n: "04", title: "Results go public", body: "Every report — pass or fail — is published. No brand pays to suppress a result. Not now, not ever.", accent: true },
            ].map((step) => (
              <article key={step.n} className="step-card" style={{
                background: step.accent ? "var(--navy-900)" : "var(--white)",
                color: step.accent ? "var(--white)" : "var(--ink)",
                borderRadius: "var(--r-lg)", padding: 28, minHeight: 240,
                display: "flex", flexDirection: "column", gap: 16,
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.02em" }}>{step.n}</div>
                <h3 className="h3">{step.title}</h3>
                <p style={{ fontSize: 14, color: step.accent ? "rgba(255,255,255,.75)" : "var(--gray-700)", margin: 0 }}>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST RESULTS */}
      <section className="section block--white" ref={resultsRef}>
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, marginBottom: 48, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow">Latest test results</span>
              <h2 className="h2" style={{ marginTop: 14, maxWidth: "24ch" }}>
                Fresh from the lab.{" "}
                <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>Updated weekly.</span>
              </h2>
            </div>
            <Link href="/results" className="btn btn--ghost-dark">View all 200+ results →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="results-grid">
            {RESULTS.map((r) => (
              <Link key={r.id} href={`/results/${r.id.toLowerCase()}`} className="result-card lift" style={{
                background: "var(--white)", border: "1px solid rgba(11,29,58,.08)",
                borderRadius: "var(--r-lg)", overflow: "hidden", display: "block",
              }}>
                <div style={{
                  aspectRatio: "4/3", background: r.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  position: "relative", overflow: "hidden",
                }}>
                  <span style={{
                    fontFamily: "var(--font-display)", fontSize: 40,
                    color: r.verdict === "fail" ? "var(--fail-700)" : "var(--navy-900)",
                    opacity: .75, fontWeight: 700, letterSpacing: "-.02em",
                  }}>
                    {r.brand}
                  </span>
                  <span style={{ position: "absolute", top: 14, left: 14 }}>
                    <VerdictBadge v={r.verdict} />
                  </span>
                </div>
                <div style={{ padding: "18px 20px 22px" }}>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>{r.brand} · {r.cat}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, lineHeight: 1.15, margin: "6px 0 14px", color: "var(--navy-900)", letterSpacing: "-.01em" }}>{r.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--gray-500)" }}>
                    <span>Tested {r.date}</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{r.id}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" style={{ background: "var(--teal-500)" }} ref={catsRef}>
        <div className="wrap">
          <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 24, marginBottom: 48, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--navy-800)" }}>Browse by category</span>
              <h2 className="h2" style={{ marginTop: 14, maxWidth: "24ch", color: "var(--navy-900)" }}>What are you looking for?</h2>
            </div>
            <p className="lede" style={{ maxWidth: "38ch", color: "var(--navy-800)" }}>200+ products across 12 categories.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }} className="cats-grid">
            {CATS.map((c) => (
              <Link key={c.slug} href={`/results?category=${c.slug}`} className="cat-tile" style={{
                background: "var(--navy-900)", color: "var(--white)",
                borderRadius: "var(--r-lg)", padding: 20, minHeight: 130,
                display: "flex", flexDirection: "column", justifyContent: "space-between",
                transition: "transform .18s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-3px)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "")}
              >
                <div style={{ width: 36, height: 36, background: "rgba(255,255,255,.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", marginTop: 4 }}>{c.count}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS + APP */}
      <section className="section block--white" ref={ctaRef}>
        <div className="wrap">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="twocol">
            <Link href="/for-brands" className="pitch-card" style={{
              background: "var(--navy-900)", color: "var(--white)",
              borderRadius: "var(--r-xl)", padding: "clamp(36px,4vw,56px)",
              position: "relative", overflow: "hidden", minHeight: 360,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              transition: "transform .2s ease, box-shadow .2s ease",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
            >
              <span style={{ position: "absolute", right: -40, top: -20, width: 220, height: 220, background: "var(--teal-500)", borderRadius: "50%", opacity: .25 }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="chip" style={{ background: "var(--teal-500)", color: "var(--navy-900)", border: 0 }}>For brands</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,3vw,40px)", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-.02em", margin: "20px 0 14px", color: "var(--white)" }}>
                  Get your product Trustified — and let the data speak.
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, maxWidth: "36ch", margin: 0, color: "rgba(255,255,255,.72)" }}>
                  Independent. Transparent. Non-negotiable. Apply for the certification consumers actually trust.
                </p>
              </div>
              <span className="btn btn--primary" style={{ alignSelf: "flex-start", position: "relative", zIndex: 1, marginTop: 24 }}>Apply for certification →</span>
            </Link>

            <Link href="/app" className="pitch-card" style={{
              background: "var(--cream)", color: "var(--ink)",
              borderRadius: "var(--r-xl)", padding: "clamp(36px,4vw,56px)",
              position: "relative", overflow: "hidden", minHeight: 360,
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              transition: "transform .2s ease, box-shadow .2s ease",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-card)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
            >
              <span style={{ position: "absolute", right: -40, top: -20, width: 220, height: 220, background: "var(--teal-100)", borderRadius: "50%", opacity: .6 }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <span className="chip chip--cream">For consumers</span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px,3vw,40px)", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-.02em", margin: "20px 0 14px" }}>
                  Scan. Check. Shop safe.
                </h3>
                <p style={{ fontSize: 15, lineHeight: 1.55, maxWidth: "36ch", margin: 0, color: "var(--gray-700)" }}>
                  Download the Trustified app and check any supplement before you swipe. iOS + Android.
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, flexWrap: "wrap", position: "relative", zIndex: 1, marginTop: 24 }}>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <span className="btn btn--dark btn--sm">App Store</span>
                  <span className="btn btn--dark btn--sm">Google Play</span>
                </div>
                <div style={{ width: 110, height: 200, background: "var(--white)", border: "8px solid var(--navy-900)", borderRadius: 22, padding: 8, display: "flex", flexDirection: "column", gap: 6, alignSelf: "end", boxShadow: "var(--shadow-card)" }}>
                  <div style={{ background: "var(--cream)", borderRadius: 6, height: 28 }} />
                  <div style={{ background: "var(--pass)", borderRadius: 6, height: 14 }} />
                  <div style={{ background: "var(--gray-100)", borderRadius: 6, height: 14 }} />
                  <div style={{ background: "var(--gray-100)", borderRadius: 6, height: 14 }} />
                  <div style={{ background: "var(--gray-100)", borderRadius: 6, height: 14, width: "60%" }} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 980px) { .hero-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 880px) {
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .process-grid { grid-template-columns: 1fr 1fr !important; }
          .results-grid { grid-template-columns: 1fr !important; }
          .cats-grid { grid-template-columns: repeat(3,1fr) !important; }
          .twocol { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) { .cats-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </>
  );
}
