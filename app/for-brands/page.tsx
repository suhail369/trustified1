"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ForBrands() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out", delay: 0.2 });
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
      <section ref={heroRef} style={{ background: "var(--navy-900)", padding: "clamp(80px,10vw,140px) 0 clamp(64px,8vw,100px)" }}>
        <div className="wrap">
          <span className="hero-el eyebrow" style={{ color: "var(--teal-100)" }}>For supplement brands</span>
          <h1 className="hero-el h1" style={{ color: "var(--white)", marginTop: 16, maxWidth: "18ch" }}>
            Prove your product is clean.{" "}
            <span style={{ fontStyle: "italic", color: "var(--teal-500)" }}>Get Trustified.</span>
          </h1>
          <p className="hero-el lede" style={{ marginTop: 24, color: "rgba(255,255,255,.78)", maxWidth: "58ch" }}>
            India&apos;s only 100% blind testing certification for supplements. We buy your product anonymously, test it in an independent lab, and publish the results — pass or fail — for the world to see.
          </p>
          <div className="hero-el" style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
            <a href="#apply" className="btn btn--primary btn--lg">Apply for certification →</a>
            <Link href="/how-it-works" className="btn btn--ghost-light btn--lg">Learn how it works</Link>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">Why brands choose Trustified</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "18ch" }}>
              The supplement industry has a trust problem.{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>We&apos;re the solution.</span>
            </h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginTop: 56 }}>
            {[
              { num: "42%", label: "of supplements fail independent quality tests in India. Standing apart matters more than ever." },
              { num: "100K+", label: "YouTube subscribers who trust our testing methodology and buy accordingly." },
              { num: "#1", label: "Google result for \"India supplement test\" — where consumers go first before buying." },
            ].map((s) => (
              <div key={s.num} style={{ background: "var(--cream)", borderRadius: "var(--r-xl)", padding: "36px 28px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,5vw,72px)", fontWeight: 600, color: "var(--navy-900)", lineHeight: 1, letterSpacing: "-.02em" }}>{s.num}</div>
                <p style={{ marginTop: 16, color: "var(--gray-700)", lineHeight: 1.6, fontSize: 15 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section block--cream">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">How certification works</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "20ch" }}>
              A transparent, four-step process designed for{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>maximum credibility.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gap: 0, marginTop: 56 }}>
            {[
              { n: "01", title: "You apply", body: "Submit the application form below with your product details. Our team reviews your submission within 5 business days." },
              { n: "02", title: "We purchase", body: "Trustified buys the product anonymously from a publicly available retail source. You don't send us a sample — ever." },
              { n: "03", title: "Lab testing", body: "The sealed product goes to Eurofins for our full 7-Level (or 8-Level Gold) testing protocol. Typically 12–18 working days." },
              { n: "04", title: "Results go public", body: "Pass or fail, the result is published within 14 days of lab completion — on trustified.in, YouTube, and the app." },
            ].map((step, i) => (
              <div key={step.n} className="fade-in" style={{
                display: "grid", gridTemplateColumns: "80px 1fr",
                gap: 32, padding: "32px 0",
                borderBottom: i < 3 ? "1px solid rgba(11,29,58,.08)" : "none",
                alignItems: "start",
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, color: "var(--teal-500)", lineHeight: 1, letterSpacing: "-.02em" }}>{step.n}</div>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p style={{ marginTop: 10, color: "var(--gray-700)", lineHeight: 1.6, maxWidth: "56ch" }}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">What certification includes</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "20ch" }}>Everything you need to build consumer trust and stand out.</h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginTop: 56 }}>
            {[
              { icon: "★", title: "Trustified Certified badge", body: "Use the badge on packaging, website, ads and marketplace listings. The mark consumers recognize." },
              { icon: "◎", title: "Brand profile page", body: "A dedicated page on trustified.in showcasing your products, test results and pass/fail history." },
              { icon: "⊞", title: "Database listing", body: "Your product appears in our searchable results database — the first place health-conscious Indians look." },
              { icon: "▶", title: "YouTube coverage", body: "Your test results are featured in a dedicated video reaching 100k+ subscribers who trust Trustified." },
            ].map((item) => (
              <div key={item.title} style={{ background: "var(--gray-50)", borderRadius: "var(--r-xl)", padding: "28px 32px", border: "1px solid rgba(11,29,58,.06)" }}>
                <div style={{ fontSize: 28, marginBottom: 16 }}>{item.icon}</div>
                <h3 className="h3">{item.title}</h3>
                <p style={{ marginTop: 10, color: "var(--gray-700)", lineHeight: 1.6 }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section block--navy">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Certification pricing</span>
            <h2 className="h2" style={{ color: "var(--white)", marginTop: 14, maxWidth: "24ch" }}>
              Transparent pricing. No hidden fees. Results{" "}
              <span style={{ fontStyle: "italic", color: "var(--teal-500)" }}>always published.</span>
            </h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 56 }}>
            {[
              {
                tier: "Standard",
                sub: "7-Level certification",
                price: "From ₹1.2L",
                period: "/ product, 6 months",
                items: ["7-Level FSSAI-benchmark testing", "Public results page", "Trustified Certified badge", "Database listing", "YouTube coverage", "6-month certification validity"],
                cta: "Apply for Standard",
                highlight: false,
              },
              {
                tier: "Gold",
                sub: "8-Level WADA certification",
                price: "From ₹1.8L",
                period: "/ product, 12 months",
                items: ["All 7 Standard tests", "WADA prohibited substance screen (195+ compounds)", "Athlete-grade certification", "Premium badge variant", "12-month validity", "Priority processing"],
                cta: "Apply for Gold",
                highlight: true,
              },
            ].map((plan) => (
              <div key={plan.tier} style={{
                background: plan.highlight ? "var(--teal-500)" : "rgba(255,255,255,.05)",
                border: "1px solid " + (plan.highlight ? "transparent" : "rgba(255,255,255,.1)"),
                borderRadius: "var(--r-xl)", padding: 36,
                color: plan.highlight ? "var(--navy-900)" : "var(--white)",
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", opacity: .7 }}>{plan.tier}</div>
                <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 18, marginTop: 8 }}>{plan.sub}</h3>
                <div style={{ marginTop: 20, marginBottom: 28 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 600, lineHeight: 1, letterSpacing: "-.02em" }}>{plan.price}</span>
                  <span style={{ fontSize: 14, opacity: .7, marginLeft: 4 }}>{plan.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px", display: "grid", gap: 10 }}>
                  {plan.items.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 10, fontSize: 14, alignItems: "flex-start" }}>
                      <span style={{ color: plan.highlight ? "var(--navy-900)" : "var(--teal-500)", fontWeight: 700, flexShrink: 0 }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#apply" className={`btn btn--lg ${plan.highlight ? "btn--dark" : "btn--ghost-light"}`} style={{ width: "100%", justifyContent: "center" }}>
                  {plan.cta} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TERMS */}
      <section className="section block--cream">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow">Non-negotiable terms</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "20ch" }}>Trustified certification is built on absolute independence.</h2>
          </div>
          <div style={{ marginTop: 48 }} className="fade-in">
            {[
              { q: "Independent testing only", a: "We do not accept brand-supplied samples under any circumstances. Every product we test is purchased anonymously by Trustified from a retail source." },
              { q: "Results are always published", a: "Pass or fail, results are made public on Trustified.in, YouTube and our app within 14 days of lab completion. There is no embargo, no preview, no negotiation." },
              { q: "No legal action", a: "By applying for certification, brands agree not to pursue legal action against Trustified for publishing accurate, lab-verified results. Disputes go through our challenge process." },
              { q: "No interference", a: "Brands may not contact our lab partners, request batch retests outside the schedule, or attempt to influence the testing protocol in any way." },
            ].map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span style={{ fontSize: 20, fontWeight: 400, lineHeight: 1 }}>+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section className="section block--white" id="apply">
        <div className="wrap" style={{ maxWidth: 720 }}>
          <div className="fade-in" style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="eyebrow">Apply for certification</span>
            <h2 className="h2" style={{ marginTop: 14 }}>Tell us about your product. We&apos;ll respond within 5 business days.</h2>
          </div>
          <form className="fade-in" onSubmit={(e) => e.preventDefault()} style={{ display: "grid", gap: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="form-grid">
              {[
                { label: "Company name", placeholder: "e.g. HealthFirst Nutrition Pvt. Ltd." },
                { label: "Contact person", placeholder: "Full name" },
                { label: "Email", placeholder: "you@company.com", type: "email" },
                { label: "Phone", placeholder: "+91 98765 43210", type: "tel" },
                { label: "Product name", placeholder: "e.g. ProWhey Isolate 2kg" },
                { label: "Category", placeholder: "e.g. Protein Powder" },
              ].map((f) => (
                <div key={f.label}>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8, color: "var(--ink-2)" }}>{f.label}</label>
                  <input type={f.type || "text"} placeholder={f.placeholder} style={{
                    width: "100%", padding: "14px 16px", borderRadius: "var(--r-md)",
                    border: "1.5px solid rgba(11,29,58,.12)", background: "var(--white)",
                    fontSize: 15, fontFamily: "var(--font-sans)", color: "var(--ink)",
                    outline: "none", transition: "border-color .15s",
                  }}
                  onFocus={e => (e.target.style.borderColor = "var(--teal-500)")}
                  onBlur={e => (e.target.style.borderColor = "rgba(11,29,58,.12)")}
                  />
                </div>
              ))}
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8, color: "var(--ink-2)" }}>Certification level</label>
              <div style={{ display: "flex", gap: 12 }}>
                {["Standard · 7-Level (₹1.2L+)", "Gold · 8-Level WADA (₹1.8L+)"].map((opt) => (
                  <label key={opt} style={{ display: "flex", gap: 10, alignItems: "center", cursor: "pointer", padding: "14px 18px", border: "1.5px solid rgba(11,29,58,.12)", borderRadius: "var(--r-md)", flex: 1, fontSize: 14, fontWeight: 500 }}>
                    <input type="radio" name="tier" value={opt} style={{ accentColor: "var(--teal-500)" }} />
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 8, color: "var(--ink-2)" }}>Additional notes (optional)</label>
              <textarea placeholder="Anything else we should know about your product or situation..." rows={4} style={{
                width: "100%", padding: "14px 16px", borderRadius: "var(--r-md)",
                border: "1.5px solid rgba(11,29,58,.12)", background: "var(--white)",
                fontSize: 15, fontFamily: "var(--font-sans)", color: "var(--ink)",
                outline: "none", resize: "vertical",
              }} />
            </div>
            <button type="submit" className="btn btn--primary btn--lg" style={{ justifyContent: "center" }}>
              Submit application →
            </button>
          </form>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="section block--navy" id="challenge">
        <div className="wrap">
          <div className="fade-in" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
            <div>
              <span className="eyebrow" style={{ color: "var(--teal-100)" }}>Disagree with a result?</span>
              <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(20px,2vw,28px)", fontWeight: 700, color: "var(--white)", marginTop: 14, maxWidth: "36ch" }}>
                If you believe a test result is inaccurate, you can formally challenge it.
              </h3>
              <p style={{ color: "rgba(255,255,255,.78)", marginTop: 12, lineHeight: 1.6 }}>
                We have a transparent dispute process that involves independent re-testing at your cost.
              </p>
            </div>
            <a href="#" className="btn btn--primary btn--lg">Learn the challenge process →</a>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) {
          .stagger-in { grid-template-columns: 1fr !important; }
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
