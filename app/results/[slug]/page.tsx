"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TESTS = [
  { label: "Protein per serve (claimed: 25g)", detected: "25.1g", limit: "≥23.75g", status: "pass" },
  { label: "Lead (Pb)", detected: "0.02 mg/kg", limit: "< 0.10 mg/kg", status: "pass" },
  { label: "Cadmium (Cd)", detected: "< 0.01 mg/kg", limit: "< 0.05 mg/kg", status: "pass" },
  { label: "Arsenic (As)", detected: "0.03 mg/kg", limit: "< 0.10 mg/kg", status: "pass" },
  { label: "Mercury (Hg)", detected: "< 0.005 mg/kg", limit: "< 0.05 mg/kg", status: "pass" },
  { label: "Amino spiking (glycine)", detected: "Not detected", limit: "< 0.5%", status: "pass" },
  { label: "Microbial load", detected: "< 100 CFU/g", limit: "< 1000 CFU/g", status: "pass" },
];

const RELATED = [
  { title: "Gold Standard 100% Whey", brand: "Optimum Nutrition", verdict: "gold", id: "b-2026-018" },
  { title: "Creapure Creatine Monohydrate", brand: "Creapure", verdict: "pass", id: "b-2026-005" },
  { title: "Nakpro Perform Whey Protein", brand: "Nakpro", verdict: "fail", id: "b-2026-009" },
];

function VerdictBadge({ v }: { v: string }) {
  const cls = v === "pass" ? "badge--pass" : v === "fail" ? "badge--fail" : "badge--gold";
  const label = v === "pass" ? "Pass" : v === "fail" ? "Fail" : "Gold";
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function ProductReport() {
  const heroRef = useRef<HTMLElement>(null);
  const scoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out", delay: 0.2 });
      }

      if (scoreRef.current) {
        const rows = scoreRef.current.querySelectorAll(".test-row");
        gsap.fromTo(rows, { x: -20, opacity: 0 }, {
          x: 0, opacity: 1, stagger: 0.07, duration: 0.5, ease: "power2.out",
          scrollTrigger: { trigger: scoreRef.current, start: "top 80%" },
        });
      }

      document.querySelectorAll(".fade-in").forEach((el) => {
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
      <section ref={heroRef} style={{ background: "var(--cream)", padding: "clamp(48px,6vw,80px) 0" }}>
        <div className="wrap">
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 24 }} className="hero-el">
            <Link href="/results" style={{ fontSize: 14, color: "var(--gray-500)", display: "flex", alignItems: "center", gap: 6 }}>
              ← All results
            </Link>
            <span style={{ color: "var(--gray-300)" }}>·</span>
            <span className="chip chip--teal">Protein Powder</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--gray-500)" }}>B-2026-031</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "start" }} className="hero-el report-header">
            <div>
              <div style={{ fontSize: 13, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>MuscleBlaze · Protein Powder</div>
              <h1 className="h1" style={{ marginTop: 10 }}>Biozyme Performance Whey</h1>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 20, flexWrap: "wrap" }}>
                <span className="badge badge--pass" style={{ fontSize: 14, padding: "8px 16px" }}>✓ Pass</span>
                <span style={{ fontSize: 14, color: "var(--gray-700)" }}>Tested March 2026</span>
                <span style={{ fontSize: 14, color: "var(--gray-700)" }}>Lab: Eurofins India</span>
              </div>
            </div>
            <div style={{ background: "var(--white)", borderRadius: "var(--r-xl)", padding: "24px 32px", textAlign: "center", border: "1px solid rgba(11,29,58,.08)", minWidth: 140 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 64, fontWeight: 700, color: "var(--pass)", lineHeight: 1 }}>7</div>
              <div style={{ fontSize: 12, color: "var(--gray-500)", marginTop: 4 }}>of 7 tests</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--pass-700)", marginTop: 4 }}>Passed</div>
            </div>
          </div>
        </div>
      </section>

      {/* SCORECARD */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <h2 className="h2" style={{ marginBottom: 32 }}>Test results scorecard</h2>
          </div>
          <div ref={scoreRef} style={{ display: "grid", gap: 10 }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px", gap: 12, padding: "12px 20px", fontSize: 12, fontWeight: 700, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".08em", borderBottom: "1px solid rgba(11,29,58,.08)" }}>
              <span>Parameter</span>
              <span>Detected</span>
              <span>FSSAI Limit</span>
              <span>Result</span>
            </div>
            {TESTS.map((t) => (
              <div key={t.label} className="test-row" style={{
                display: "grid", gridTemplateColumns: "2fr 1fr 1fr 80px", gap: 12,
                padding: "16px 20px", background: t.status === "pass" ? "var(--gray-50)" : "#fff5f5",
                borderRadius: "var(--r-md)", alignItems: "center",
                border: "1px solid " + (t.status === "pass" ? "rgba(11,29,58,.06)" : "rgba(239,68,68,.2)"),
              }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{t.label}</span>
                <span style={{ fontSize: 14, fontFamily: "var(--font-mono)", color: t.status === "pass" ? "var(--pass-700)" : "var(--fail-700)" }}>{t.detected}</span>
                <span style={{ fontSize: 13, color: "var(--gray-500)", fontFamily: "var(--font-mono)" }}>{t.limit}</span>
                <span className={`badge badge--soft-${t.status}`}>{t.status === "pass" ? "Pass" : "Fail"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERDICT + LAB */}
      <section className="section block--navy">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Trustified verdict</span>
              <h2 className="h2" style={{ color: "var(--white)", marginTop: 16 }}>This product passes all 7 parameters.</h2>
              <p style={{ color: "rgba(255,255,255,.78)", lineHeight: 1.7, marginTop: 16, fontSize: 16 }}>
                MuscleBlaze Biozyme Performance Whey delivers on its label claims. Protein content is within 0.4% of stated values. No amino spiking detected. All heavy metals below FSSAI limits. Microbial load acceptable. This is one of the cleanest protein powders we&apos;ve tested in 2026.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
                <a href="#" className="btn btn--primary">Download lab PDF →</a>
                <a href="#" className="btn btn--ghost-light">Watch testing video</a>
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,.05)", borderRadius: "var(--r-xl)", padding: 32, border: "1px solid rgba(255,255,255,.1)" }}>
              <div className="eyebrow" style={{ color: "var(--teal-100)" }}>Lab details</div>
              <div style={{ marginTop: 20, display: "grid", gap: 16 }}>
                {[
                  { label: "Lab partner", val: "Eurofins India" },
                  { label: "Sample ID", val: "EU-IN-2026-031-A" },
                  { label: "Date received", val: "12 March 2026" },
                  { label: "Date reported", val: "18 March 2026" },
                  { label: "Methodology", val: "ISO/IEC 17025" },
                  { label: "Accreditation", val: "NABL #7702" },
                ].map((row) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,.08)", paddingBottom: 12 }}>
                    <span style={{ fontSize: 13, color: "rgba(255,255,255,.55)" }}>{row.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">Related results</span>
            <h2 className="h2" style={{ marginTop: 14, marginBottom: 40 }}>More from this category</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }} className="results-grid">
            {RELATED.map((r) => (
              <Link key={r.id} href={`/results/${r.id}`} className="lift" style={{
                background: "var(--white)", border: "1px solid rgba(11,29,58,.08)",
                borderRadius: "var(--r-lg)", padding: "24px", display: "block",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <VerdictBadge v={r.verdict} />
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--gray-400)" }}>{r.id.toUpperCase()}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600, marginBottom: 6 }}>{r.brand}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 600, lineHeight: 1.2, color: "var(--navy-900)" }}>{r.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) {
          .report-header { grid-template-columns: 1fr !important; }
          .fade-in > div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
          .results-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .results-grid { grid-template-columns: 1fr !important; }
          [style*="gridTemplateColumns: \"2fr 1fr 1fr"] { grid-template-columns: 1fr auto 80px !important; }
          [style*="grid-template-columns: \"2fr 1fr 1fr"] span:nth-child(3) { display: none; }
        }
      `}</style>
    </>
  );
}
