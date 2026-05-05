"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ALL_RESULTS = [
  { brand: "MuscleBlaze", cat: "Protein Powder", title: "Biozyme Performance Whey", date: "Mar 2026", id: "B-2026-031", verdict: "pass", bg: "var(--cream)" },
  { brand: "Optimum Nutrition", cat: "Protein Powder", title: "Gold Standard 100% Whey", date: "Feb 2026", id: "B-2026-018", verdict: "gold", bg: "var(--sand)" },
  { brand: "Dabur", cat: "Honey", title: "Dabur 100% Pure Honey", date: "Feb 2026", id: "B-2026-014", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "Nakpro", cat: "Protein Powder", title: "Nakpro Perform Whey Protein", date: "Jan 2026", id: "B-2026-009", verdict: "fail", bg: "#fee2e2" },
  { brand: "Creapure", cat: "Creatine", title: "Creapure Creatine Monohydrate", date: "Jan 2026", id: "B-2026-005", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "HealthKart", cat: "Fish Oil", title: "HK Vitals Omega-3 Fish Oil", date: "Dec 2025", id: "B-2025-204", verdict: "fail", bg: "var(--cream)" },
  { brand: "MuscleBlaze", cat: "Creatine", title: "MuscleBlaze Creatine Monohydrate", date: "Dec 2025", id: "B-2025-198", verdict: "pass", bg: "var(--cream)" },
  { brand: "Patanjali", cat: "Honey", title: "Patanjali Pure Honey", date: "Nov 2025", id: "B-2025-187", verdict: "fail", bg: "#fee2e2" },
  { brand: "Fast&Up", cat: "Protein Powder", title: "Fast&Up Whey Isolate", date: "Nov 2025", id: "B-2025-180", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "Wellbeing Nutrition", cat: "Vitamins", title: "Daily Greens Multivitamin", date: "Oct 2025", id: "B-2025-165", verdict: "pass", bg: "var(--cream)" },
  { brand: "Himalaya", cat: "Fish Oil", title: "Himalaya Omega-3", date: "Oct 2025", id: "B-2025-159", verdict: "pass", bg: "var(--teal-50)" },
  { brand: "AS-IT-IS Nutrition", cat: "Protein Powder", title: "ATOM Whey Protein", date: "Sep 2025", id: "B-2025-142", verdict: "fail", bg: "#fee2e2" },
];

const CATEGORIES = ["All", "Protein Powder", "Creatine", "Honey", "Fish Oil", "Vitamins", "BCAA / EAA"];
const VERDICTS = ["All", "Pass", "Fail", "Gold"];

function VerdictBadge({ v }: { v: string }) {
  const cls = v === "pass" ? "badge--pass" : v === "fail" ? "badge--fail" : "badge--gold";
  const label = v === "pass" ? "Pass" : v === "fail" ? "Fail" : "Gold";
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function Results() {
  const [catFilter, setCatFilter] = useState("All");
  const [verdictFilter, setVerdictFilter] = useState("All");
  const [search, setSearch] = useState("");
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = ALL_RESULTS.filter((r) => {
    const catOk = catFilter === "All" || r.cat === catFilter;
    const verdictOk = verdictFilter === "All" || r.verdict === verdictFilter.toLowerCase();
    const searchOk = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.brand.toLowerCase().includes(search.toLowerCase());
    return catOk && verdictOk && searchOk;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out", delay: 0.2 });
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".result-card");
    gsap.fromTo(cards, { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: "power2.out" });
  }, [filtered.length, catFilter, verdictFilter]);

  return (
    <>
      <Nav />

      {/* HERO */}
      <section ref={heroRef} style={{ background: "var(--cream)", padding: "clamp(64px,8vw,100px) 0 clamp(48px,6vw,80px)" }}>
        <div className="wrap">
          <span className="hero-el eyebrow">Results database</span>
          <h1 className="hero-el h1" style={{ marginTop: 16, maxWidth: "20ch" }}>
            200+ products.{" "}
            <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>Zero filters.</span>
          </h1>
          <p className="hero-el lede" style={{ marginTop: 20 }}>Every test result, every brand, every verdict — publicly accessible and verifiable.</p>

          {/* Search */}
          <div className="hero-el search" style={{ maxWidth: 640, marginTop: 32 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: "var(--gray-500)", flexShrink: 0 }}>
              <path d="M17.5 17.5l-4-4m0 0A6.5 6.5 0 1 0 4 13.5a6.5 6.5 0 0 0 9.5 0z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              placeholder="Search products or brands..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <section className="section block--white">
        <div className="wrap">
          {/* Filter bar */}
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 40, alignItems: "center", borderBottom: "1px solid rgba(11,29,58,.08)", paddingBottom: 24 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--gray-500)", marginBottom: 10 }}>Category</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => setCatFilter(c)} style={{
                    padding: "8px 14px", borderRadius: "var(--r-pill)", fontSize: 13, fontWeight: 500,
                    background: catFilter === c ? "var(--navy-900)" : "var(--gray-100)",
                    color: catFilter === c ? "var(--white)" : "var(--ink-2)",
                    border: 0, cursor: "pointer", transition: "background .15s, color .15s",
                  }}>{c}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--gray-500)", marginBottom: 10 }}>Verdict</div>
              <div style={{ display: "flex", gap: 6 }}>
                {VERDICTS.map((v) => (
                  <button key={v} onClick={() => setVerdictFilter(v)} style={{
                    padding: "8px 14px", borderRadius: "var(--r-pill)", fontSize: 13, fontWeight: 500,
                    background: verdictFilter === v ? "var(--navy-900)" : "var(--gray-100)",
                    color: verdictFilter === v ? "var(--white)" : "var(--ink-2)",
                    border: 0, cursor: "pointer", transition: "background .15s, color .15s",
                  }}>{v}</button>
                ))}
              </div>
            </div>
            <div style={{ marginLeft: "auto", color: "var(--gray-500)", fontSize: 13 }}>
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>

          {/* Cards grid */}
          <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="results-grid">
            {filtered.map((r) => (
              <Link key={r.id} href={`/results/${r.id.toLowerCase()}`} className="result-card lift" style={{
                background: "var(--white)", border: "1px solid rgba(11,29,58,.08)",
                borderRadius: "var(--r-lg)", overflow: "hidden", display: "block",
              }}>
                <div style={{ aspectRatio: "4/3", background: r.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 36, color: r.verdict === "fail" ? "var(--fail-700)" : "var(--navy-900)", opacity: .7, fontWeight: 700, letterSpacing: "-.02em" }}>{r.brand}</span>
                  <span style={{ position: "absolute", top: 14, left: 14 }}><VerdictBadge v={r.verdict} /></span>
                </div>
                <div style={{ padding: "18px 20px 22px" }}>
                  <div style={{ fontSize: 12, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>{r.brand} · {r.cat}</div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, lineHeight: 1.2, margin: "6px 0 14px", color: "var(--navy-900)", letterSpacing: "-.01em" }}>{r.title}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--gray-500)" }}>
                    <span>Tested {r.date}</span>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{r.id}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--gray-500)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 600, color: "var(--gray-300)", letterSpacing: "-.02em" }}>No results</div>
              <p style={{ marginTop: 12 }}>Try adjusting your filters or search term.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) { .results-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 600px) { .results-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
