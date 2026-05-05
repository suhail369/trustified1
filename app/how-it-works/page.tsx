"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power3.out", delay: 0.2 });
      }

      document.querySelectorAll(".fade-in").forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, {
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
      <section ref={heroRef} style={{ background: "var(--navy-900)", padding: "clamp(80px,10vw,140px) 0 clamp(64px,8vw,100px)" }}>
        <div className="wrap">
          <span className="hero-el eyebrow" style={{ color: "var(--teal-100)" }}>How it works</span>
          <h1 className="hero-el h1" style={{ color: "var(--white)", marginTop: 16, maxWidth: "18ch" }}>
            100% blind testing.{" "}
            <span style={{ fontStyle: "italic", color: "var(--teal-500)" }}>Zero</span>{" "}
            brand influence.
          </h1>
          <p className="hero-el lede" style={{ marginTop: 24, color: "rgba(255,255,255,.78)", maxWidth: "58ch" }}>
            We buy every product ourselves, record every step, and test it against India&apos;s FSSAI standards. No brand has ever sent us a free sample. No brand ever will.
          </p>
        </div>
      </section>

      {/* STEP 01 */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(40px,6vw,80px)", alignItems: "center" }} >
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(80px,10vw,120px)", fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.03em" }}>01</div>
              <h2 className="h2" style={{ marginTop: 16 }}>We buy it — with our own money.</h2>
              <p className="lede" style={{ marginTop: 20, color: "var(--gray-700)" }}>
                Every product we test is purchased anonymously from retail platforms like Amazon, Flipkart, or brand websites. We never accept free samples, gifted products, or brand-sponsored units. This ensures the product we test is the exact same product you would receive at home. No cherry-picked batches. No special treatment.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
                {["Amazon", "Flipkart", "Brand DTC", "Retail stores"].map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
            <div style={{ background: "var(--cream)", borderRadius: "var(--r-xl)", padding: 40, minHeight: 320, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,5vw,64px)", fontWeight: 600, lineHeight: 1, letterSpacing: "-.02em", color: "var(--navy-900)" }}>Anonymous purchase.</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="chip chip--teal">No free samples</span>
                <span className="chip chip--teal">No brand contact</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 02 */}
      <section className="section block--navy">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(40px,6vw,80px)", alignItems: "center" }}>
            <div style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "var(--r-xl)", padding: 32, minHeight: 280, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="chip" style={{ background: "rgba(255,255,255,.08)", borderColor: "rgba(255,255,255,.16)", color: "rgba(255,255,255,.85)" }}>● REC</span>
                <span style={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,.65)", fontSize: 12 }}>00:14:32 / 00:21:08</span>
              </div>
              <div style={{ flex: 1, background: "rgba(0,168,120,.12)", borderRadius: "var(--r-md)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: 64, height: 64, background: "rgba(255,255,255,.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M5 3l14 9-14 9V3z"/></svg>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.55)", fontFamily: "var(--font-mono)" }}>Unboxing to seal verification — full chain of custody</div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(80px,10vw,120px)", fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.03em" }}>02</div>
              <h2 className="h2" style={{ marginTop: 16, color: "var(--white)" }}>Every step is recorded on camera.</h2>
              <p className="lede" style={{ marginTop: 20, color: "rgba(255,255,255,.78)" }}>
                From unboxing to seal verification to sample preparation, every step of our process is filmed and published on our YouTube channel. This creates a transparent, tamper-proof chain of custody that anyone can verify. Nothing happens off-camera. Every cut is timestamped.
              </p>
              <a href="#" className="btn btn--ghost-light" style={{ marginTop: 24 }}>Watch our testing videos →</a>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 03 */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(40px,6vw,80px)", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(80px,10vw,120px)", fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.03em" }}>03</div>
              <h2 className="h2" style={{ marginTop: 16 }}>Sealed product, straight to the lab.</h2>
              <p className="lede" style={{ marginTop: 20, color: "var(--gray-700)" }}>
                The sealed product is sent directly to Eurofins — a globally recognized testing laboratory that is NABL-accredited and compliant with ISO/IEC 17025 standards. Our lab partners test for heavy metals, nutritional content, contaminants, and more — using internationally accepted analytical methods.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
                {["NABL accredited", "ISO/IEC 17025", "Sealed transit"].map((s) => (
                  <span key={s} className="chip chip--teal">{s}</span>
                ))}
              </div>
            </div>
            <div style={{ background: "var(--teal-50)", borderRadius: "var(--r-xl)", padding: 40, display: "flex", flexDirection: "column", gap: 24 }}>
              <div>
                <div className="eyebrow">Sample id</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, marginTop: 6 }}>EU-IN-2026-031-A</div>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,4.5vw,64px)", fontWeight: 600, lineHeight: 1, letterSpacing: "-.02em", color: "var(--navy-900)" }}>Eurofins<br />Scientific.</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span className="chip">900+ labs</span>
                <span className="chip">62 countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 04 */}
      <section className="section block--cream">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(40px,6vw,80px)", alignItems: "center" }}>
            <div style={{ background: "var(--white)", borderRadius: "var(--r-xl)", padding: 32, border: "1px solid rgba(11,29,58,.08)", display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="badge badge--pass">Pass</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--gray-500)" }}>B-2026-031</span>
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px,4vw,56px)", fontWeight: 600, lineHeight: 1, letterSpacing: "-.02em", color: "var(--navy-900)" }}>Biozyme Performance Whey</div>
              <div style={{ display: "grid", gap: 10 }}>
                {[
                  { label: "Protein per serve", val: "25.1g", ok: true },
                  { label: "Heavy metals", val: "Below limits", ok: true },
                  { label: "Amino spiking", val: "Not detected", ok: true },
                ].map((row) => (
                  <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", background: "var(--gray-50)", borderRadius: 10 }}>
                    <span style={{ fontSize: 13, color: "var(--gray-700)" }}>{row.label}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: row.ok ? "var(--pass-700)" : "var(--fail-700)" }}>{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(80px,10vw,120px)", fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.03em" }}>04</div>
              <h2 className="h2" style={{ marginTop: 16 }}>Pass or fail — the world sees it.</h2>
              <p className="lede" style={{ marginTop: 20, color: "var(--gray-700)" }}>
                Once the lab report is ready, we publish every result — whether the product passes or fails. There is no negotiation, no brand review period, and no suppression of results. Every report is made available on our website and app with full transparency, including detected values, FSSAI limits, and our verdict.
              </p>
              <Link href="/results" className="btn btn--dark" style={{ marginTop: 24 }}>Browse all 200+ results →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTING LEVELS */}
      <section className="section block--navy" id="testing">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Testing levels</span>
            <h2 className="h2" style={{ color: "var(--white)", marginTop: 14, maxWidth: "18ch" }}>
              Two tiers. Both internationally{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-500)" }}>benchmarked.</span>
            </h2>
            <p className="lede" style={{ marginTop: 18, color: "rgba(255,255,255,.78)" }}>
              Our standard 7-Level protocol meets every FSSAI parameter. Gold (8-Level) adds WADA-compliant doping screening for athletes and competitive lifters.
            </p>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 48 }}>
            {[
              {
                tier: "Standard · 7-Level",
                color: "var(--teal-500)",
                items: ["Protein content", "Heavy metals (Pb, Cd, As, Hg)", "Amino acid profile", "Amino spiking detection", "Microbial load", "Label claim accuracy", "Adulteration markers"],
              },
              {
                tier: "Gold · 8-Level WADA",
                color: "var(--gold)",
                items: ["All 7 Standard tests", "WADA banned substance screening", "Anabolic steroids", "Stimulants & diuretics", "Peptide hormones", "Beta-blockers", "Masking agents", "195+ prohibited substances"],
              },
            ].map((tier) => (
              <div key={tier.tier} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "var(--r-xl)", padding: 32 }}>
                <span className="badge" style={{ background: tier.color, color: tier.color === "var(--gold)" ? "#3a2602" : "var(--navy-900)", marginBottom: 20, display: "inline-flex" }}>{tier.tier}</span>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 12 }}>
                  {tier.items.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, color: "rgba(255,255,255,.85)" }}>
                      <span style={{ width: 6, height: 6, background: tier.color, borderRadius: "50%", flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">What gets tested</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "18ch" }}>
              Twelve categories live.{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>Eight more in the pipeline.</span>
            </h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 48 }}>
            {[
              { name: "Protein Powder", n: "68 tested", f: "38% fail" },
              { name: "Creatine", n: "22 tested", f: "14% fail" },
              { name: "Fish Oil", n: "14 tested", f: "50% fail" },
              { name: "Vitamins / Minerals", n: "19 tested", f: "32% fail" },
              { name: "Honey", n: "31 tested", f: "29% fail" },
              { name: "BCAA / EAA", n: "9 tested", f: "22% fail" },
              { name: "Nut Butters", n: "11 tested", f: "18% fail" },
              { name: "Protein Bars", n: "8 tested", f: "38% fail" },
              { name: "Mass Gainer", n: "7 tested", f: "43% fail" },
              { name: "Shilajit", n: "6 tested", f: "67% fail" },
              { name: "Dark Chocolate", n: "5 tested", f: "20% fail" },
              { name: "Cereals", n: "3 tested", f: "33% fail" },
            ].map((cat) => (
              <Link key={cat.name} href={`/results?category=${cat.name.toLowerCase().replace(/\s+/g, "-")}`} style={{
                background: "var(--gray-50)", border: "1px solid rgba(11,29,58,.06)",
                borderRadius: "var(--r-lg)", padding: "18px 20px",
                transition: "background .15s, border-color .15s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--teal-50)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,168,120,.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "var(--gray-50)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(11,29,58,.06)"; }}
              >
                <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 16, margin: 0 }}>{cat.name}</h3>
                <span style={{ display: "block", fontSize: 12, color: "var(--gray-500)", marginTop: 6 }}>{cat.n} · {cat.f}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LAB */}
      <section className="section block--mint" id="lab">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "clamp(40px,6vw,80px)", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(56px,8vw,100px)", lineHeight: .9, letterSpacing: "-.03em", color: "var(--navy-900)" }}>
              Eurofins<span style={{ color: "var(--teal-500)" }}>.</span>
            </div>
            <div>
              <span className="eyebrow">Lab partner</span>
              <h2 className="h2" style={{ marginTop: 14, maxWidth: "18ch" }}>
                Tested by{" "}
                <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>Eurofins.</span>{" "}
                Trusted worldwide.
              </h2>
              <p className="lede" style={{ marginTop: 18 }}>
                Eurofins is one of the world&apos;s largest networks of testing laboratories — 900+ labs across 62 countries. Our samples are tested at NABL-accredited Eurofins facilities under ISO/IEC 17025, the international benchmark for testing and calibration. Validated, reproducible, legally defensible.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 24 }}>
                {["NABL accredited", "ISO/IEC 17025", "62 countries", "900+ global labs"].map((s) => (
                  <span key={s} className="chip chip--teal">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section block--navy">
        <div className="wrap" style={{ textAlign: "center" }}>
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Ready to verify?</span>
            <h2 className="h2" style={{ color: "var(--white)", marginTop: 14 }}>See the results for yourself.</h2>
            <p className="lede" style={{ color: "rgba(255,255,255,.78)", marginTop: 18, marginLeft: "auto", marginRight: "auto" }}>200+ products, every report public, every lab PDF downloadable.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
              <Link href="/results" className="btn btn--primary btn--lg">Browse the database →</Link>
              <Link href="/for-brands" className="btn btn--ghost-light btn--lg">Get certified</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) {
          .fade-in > div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
          .stagger-in { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .stagger-in { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
