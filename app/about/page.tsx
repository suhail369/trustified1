"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const heroRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const els = heroRef.current.querySelectorAll(".hero-el");
        gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: "power3.out", delay: 0.2 });
      }

      const targets = [200, 28, 42, 100];
      const suffixes = ["+", "+", "%", "%"];
      numberRefs.current.forEach((el, i) => {
        if (!el) return;
        const numEl = el.querySelector(".count-num");
        if (!numEl) return;
        const obj = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: targets[i], duration: 1.4, ease: "power2.out",
              onUpdate: () => { numEl.textContent = Math.round(obj.val) + suffixes[i]; },
            });
            gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.1 });
          },
        });
      });

      document.querySelectorAll(".fade-in").forEach((el) => {
        gsap.fromTo(el, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });

      document.querySelectorAll(".stagger-in").forEach((container) => {
        const items = container.querySelectorAll(":scope > *");
        gsap.fromTo(items, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.6, ease: "power2.out",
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
      <section ref={heroRef} style={{ background: "var(--cream)", padding: "clamp(80px,10vw,140px) 0 clamp(64px,8vw,100px)" }}>
        <div className="wrap">
          <span className="hero-el eyebrow">About Trustified</span>
          <h1 className="hero-el h1" style={{ marginTop: 16, maxWidth: "20ch" }}>
            Our duty is to consumers,{" "}
            <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>not</span>{" "}
            companies.
          </h1>
          <p className="hero-el lede" style={{ marginTop: 24, maxWidth: "58ch" }}>
            India&apos;s supplement market is worth over $6 billion, yet there is virtually no independent oversight on what goes inside the products you consume every day. That&apos;s the trust problem we exist to solve.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="section block--white">
        <div className="wrap">
          <div className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "clamp(48px,7vw,96px)", alignItems: "start" }}>
            <h2 className="h2">Why we started <span style={{ fontStyle: "italic", color: "var(--teal-700)" }}>testing.</span></h2>
            <div style={{ display: "grid", gap: 20 }}>
              <p style={{ color: "var(--gray-700)", lineHeight: 1.7, fontSize: 16 }}>
                It started with a simple question — &ldquo;Is my protein powder actually safe?&rdquo; In early 2024, we decided to test some of India&apos;s most popular protein powders ourselves. Not by trusting the labels, but by sending them to a world-class lab and checking the actual contents against what was being promised to consumers.
              </p>
              <p style={{ color: "var(--gray-700)", lineHeight: 1.7, fontSize: 16 }}>
                The results were alarming. Nearly half of the products we tested failed to meet their own label claims. Some contained significantly less protein than advertised. Others had undisclosed heavy metal contamination above FSSAI safe limits. A few showed amino spiking — the deceptive practice of adding cheap amino acids to artificially inflate protein readings.
              </p>
              <blockquote style={{
                background: "var(--cream)", borderRadius: "var(--r-lg)",
                padding: "24px 28px", borderLeft: "3px solid var(--teal-500)",
                fontFamily: "var(--font-display)", fontSize: "clamp(18px,1.8vw,22px)",
                fontWeight: 600, lineHeight: 1.4, fontStyle: "italic",
                color: "var(--navy-900)", margin: 0,
              }}>
                &ldquo;What struck us even more was the silence. No government body was routinely testing these products. No consumer platform was giving buyers independent, lab-verified data.&rdquo;
              </blockquote>
              <p style={{ color: "var(--gray-700)", lineHeight: 1.7, fontSize: 16 }}>
                Brands were essentially self-certifying their products with zero accountability. We knew that had to change. Trustified was founded to build the testing infrastructure that India&apos;s supplement consumers deserve — a public, independent, lab-verified database of every supplement that matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="section" style={{ background: "var(--teal-500)" }}>
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--navy-800)" }}>By the numbers</span>
            <h2 className="h2" style={{ marginTop: 14, maxWidth: "18ch", color: "var(--navy-900)" }}>
              Two years of <span style={{ fontStyle: "italic" }}>independent</span> work, summarised.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 56 }} className="nums-grid">
            {[
              { val: "200+", label: "Products blind-tested since founding" },
              { val: "28+", label: "Brands in our public database" },
              { val: "42%", label: "Of products that failed at least one test parameter" },
              { val: "100%", label: "Of test results published — pass or fail, every time" },
            ].map((n, i) => (
              <div key={i} ref={el => { numberRefs.current[i] = el; }} style={{
                background: "var(--navy-900)", borderRadius: "var(--r-xl)", padding: "32px 28px", color: "var(--white)",
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,5vw,72px)", fontWeight: 600, lineHeight: 1, letterSpacing: "-.02em", color: "var(--teal-500)" }}>
                  <span className="count-num">{n.val}</span>
                </div>
                <div style={{ marginTop: 14, fontSize: 14, color: "rgba(255,255,255,.75)", lineHeight: 1.5 }}>{n.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section block--navy">
        <div className="wrap">
          <div className="fade-in">
            <span className="eyebrow" style={{ color: "var(--teal-100)" }}>What we stand for</span>
            <h2 className="h2" style={{ color: "var(--white)", marginTop: 14, maxWidth: "18ch" }}>Three principles. Non-negotiable, since day one.</h2>
          </div>
          <div className="stagger-in" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 56 }}>
            {[
              { n: "01", title: "Search-first transparency", body: "The product database is the product. Search any supplement in 5 seconds and see exactly what we found." },
              { n: "02", title: "Independence over revenue", body: "We do not accept advertising or sponsorship from brands we certify. Our pricing is published." },
              { n: "03", title: "Show the data, not the spin", body: "Every result is backed by an Eurofins lab report and a YouTube video. You can verify our work." },
            ].map((p) => (
              <div key={p.n} style={{ borderTop: "1px solid rgba(255,255,255,.15)", paddingTop: 28 }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--teal-500)", lineHeight: 1 }}>{p.n}</div>
                <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 20, color: "var(--white)", margin: "14px 0 12px" }}>{p.title}</h3>
                <p style={{ color: "rgba(255,255,255,.72)", lineHeight: 1.6, margin: 0, fontSize: 15 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section block--white">
        <div className="wrap" style={{ maxWidth: 800 }}>
          <div className="fade-in">
            <span className="eyebrow">Frequently asked</span>
            <h2 className="h2" style={{ marginTop: 14, marginBottom: 48, maxWidth: "24ch" }}>The questions consumers ask us most.</h2>
          </div>
          <div className="fade-in">
            {[
              { q: "Is Trustified affiliated with any brand?", a: "No. Trustified is an independent platform. We do not accept advertising, sponsorship, or paid placement from any brand we test or certify. Our only brand revenue is the published certification fee." },
              { q: "How are products selected for testing?", a: 'We prioritize the highest-selling products in each category, plus consumer-requested products via our "Request a test" form. Selection criteria are published on our methodology page.' },
              { q: "How often are certified products re-tested?", a: "Standard certification: every 6 months. Gold certification: every 12 months. Re-tests use the same blind purchase methodology — brands cannot send us product." },
              { q: "Is Trustified a government body?", a: "No. We are a private, independent consumer information platform. We are not affiliated with FSSAI or any government regulatory body. We benchmark our tests against FSSAI limits as the regulatory standard." },
              { q: "Can a brand pay to remove a negative result?", a: "No. Under no circumstances do we accept payment to alter, suppress, or delay the publication of any test result. This is stated in our published certification terms and in our founding principles." },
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

      {/* CONTACT */}
      <section className="section block--mint">
        <div className="wrap">
          <div className="fade-in" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "clamp(20px,2vw,28px)", color: "var(--navy-900)" }}>
                Have a question, a tip, or a brand to investigate?
              </h3>
              <p style={{ color: "var(--gray-700)", marginTop: 10, lineHeight: 1.6 }}>Consumers, journalists, researchers — write to us. We read everything.</p>
            </div>
            <a href="mailto:hello@trustified.in" className="btn btn--dark btn--lg">hello@trustified.in →</a>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section id="disclaimer" style={{ background: "var(--gray-50)", padding: "40px 0" }}>
        <div className="wrap">
          <p style={{ fontSize: 13, color: "var(--gray-500)", lineHeight: 1.7 }}>
            <strong>Disclaimer.</strong> Trustified is an independent consumer information platform. The test results and certifications published on this website are based on laboratory analysis of specific product samples purchased at specific points in time. Results reflect the tested batch only and may not represent all batches of a given product. Trustified does not make medical claims, endorse specific products, or provide health advice. Consumers should consult qualified health professionals before making supplement decisions. FSSAI limits referenced on this platform are sourced from publicly available regulatory documents and are used solely as benchmarks for consumer information. Trustified is not affiliated with FSSAI or any government regulatory body.
          </p>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 880px) {
          .fade-in > div[style*="grid-template-columns: \"1fr 1.4fr\""] { grid-template-columns: 1fr !important; }
          .nums-grid { grid-template-columns: 1fr 1fr !important; }
          .stagger-in { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) { .nums-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
