import Link from "next/link";
import Nav from "@/components/marketing/Nav";
import Footer from "@/components/marketing/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom-built systems for businesses running real workflows, not another template. Full source code, 5 years of support.",
};

const ADDONS = [
  {
    icon: "[ iOS ]",
    title: "iOS App",
    price: "$2,500",
    note: "+ $99 Apple fee",
    desc: "React Native build, App Store submission, 1 year of updates included.",
    free: "Free with Custom Systems (lifetime)",
  },
  {
    icon: "[ AND ]",
    title: "Android App",
    price: "$2,000",
    note: "",
    desc: "React Native build, Google Play submission, 1 year of updates included.",
    free: null,
  },
  {
    icon: "[ x2 ]",
    title: "Both Platforms",
    price: "$3,800",
    note: "",
    desc: "Full cross-platform build, both stores, 1 year of updates.",
    free: null,
  },
  {
    icon: "[ +1yr ]",
    title: "App Maintenance",
    price: "+$500",
    note: "/yr",
    desc: "Bug fixes, OS updates, App Store compliance renewals.",
    free: null,
  },
];

const EXTRA_ADDONS = [
  { name: "Logo & Brand Kit", price: "$100", desc: "One-time. Logo, colors, fonts, brand guidelines", highlight: false },
  { name: "Google Workspace Email", price: "+$150/yr", desc: "Managed name@yourdomain.com for your team", highlight: false },
  { name: "Rush Build", price: "+$500", desc: "Site live within 5 business days", highlight: false },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main style={{ position: "relative", zIndex: 1 }}>

        {/* ── HERO ── */}
        <section style={{ padding: "100px 0 60px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
            <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 24, height: 1, background: "var(--accent)", display: "inline-block" }} />
              // CUSTOM SYSTEMS · 5YR SUPPORT
            </div>
            <h1 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: "clamp(48px,7vw,96px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-0.04em", marginBottom: 32 }}>
              Real systems for<br />
              <em style={{ fontStyle: "italic", fontWeight: 300, color: "var(--accent)" }}>businesses that outgrew templates.</em>
            </h1>
            <p style={{ fontSize: 20, color: "var(--dim)", maxWidth: 580, lineHeight: 1.5 }}>
              Full custom builds (Next.js, React, whatever the workflow actually needs) for businesses where a page builder can't keep up. Every project is real code you own outright, no subscription, no platform lock-in, from a quick launch to a full system.
            </p>
          </div>
        </section>

        {/* ── BUILDS (both tiers own the code, no subscriptions) ── */}
        <section style={{ padding: "80px 0 120px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 24 }}>
              <h2 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 48, fontWeight: 400, lineHeight: 1, letterSpacing: "-0.03em" }}>
                Custom <em style={{ fontStyle: "italic", fontWeight: 300, color: "var(--accent)" }}>Builds</em>
              </h2>
              <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--dim)", letterSpacing: "0.1em" }}>
                // YOU OWN IT FOREVER
              </div>
            </div>
            <p style={{ fontSize: 16, color: "var(--dim)", maxWidth: 640, lineHeight: 1.6, marginBottom: 60 }}>
              Not a template with your logo on it. Real code, yours to keep, no monthly platform fee either way. The only question is how much system you actually need.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="custom-grid">
              {/* Quick Build */}
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "48px 40px" }}>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>
                  ◇ QUICK BUILD
                </div>
                <p style={{ fontSize: 14, color: "var(--dim)", lineHeight: 1.6, marginBottom: 24 }}>
                  A clean, fast, one-time build for a straightforward presence. Good for a launch, a portfolio, a simple business site.
                </p>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--dim)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
                  Starting at
                </div>
                <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 56, fontWeight: 400, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 8, color: "var(--foreground)" }}>
                  $1,500
                </div>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, color: "var(--dim)", marginBottom: 32 }}>
                  One-time. Final price depends on pages and scope.
                </div>
                <ul style={{ listStyle: "none", marginBottom: 32 }}>
                  {[
                    "1 to 5 pages, fully custom",
                    "Hosted on Vercel or your choice",
                    "Full source code, yours to keep",
                    "1 year of support included",
                    "Live in 1 to 2 weeks",
                  ].map((f) => (
                    <li key={f} style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", fontSize: 14, color: "var(--dim)", display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: "var(--accent)", fontFamily: "var(--font-jetbrains),monospace" }}>→</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/intake" style={{ display: "inline-block", fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, padding: "14px 28px", borderRadius: 4, background: "transparent", color: "var(--foreground)", border: "1px solid var(--dimmer)", fontWeight: 600, textDecoration: "none" }}>
                  Request a quote →
                </Link>
              </div>

              {/* Custom Systems */}
              <div style={{ background: "linear-gradient(135deg, #1A1F0A 0%, #131315 100%)", border: "1px solid var(--accent-dim)", borderRadius: 8, padding: "48px 40px" }}>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>
                  ◆ CUSTOM SYSTEMS
                </div>
                <p style={{ fontSize: 14, color: "var(--dim)", lineHeight: 1.6, marginBottom: 24 }}>
                  A real system built around how your business actually operates: custom integrations, internal tools, workflows that save hours.
                </p>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--dim)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>
                  Starting at
                </div>
                <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 56, fontWeight: 400, letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 8, color: "var(--foreground)" }}>
                  $4,000
                </div>
                <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, color: "var(--dim)", marginBottom: 32 }}>
                  Quote-based. Final price depends on scope.
                </div>
                <ul style={{ listStyle: "none", marginBottom: 32 }}>
                  {[
                    "Next.js, React, whatever the workflow needs",
                    "Full source code, yours to keep",
                    "5 years of support included",
                    "Custom integrations available",
                    "FREE iOS app included ✦",
                    "Android app available as add-on",
                  ].map((f) => (
                    <li key={f} style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", fontSize: 14, color: f.startsWith("FREE") ? "var(--foreground)" : "var(--dim)", display: "flex", alignItems: "center", gap: 12, fontWeight: f.startsWith("FREE") ? 500 : 400 }}>
                      <span style={{ color: "var(--accent)", fontFamily: "var(--font-jetbrains),monospace" }}>→</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/intake" style={{ display: "inline-block", fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, padding: "14px 28px", borderRadius: 4, background: "var(--accent)", color: "var(--background)", fontWeight: 600, textDecoration: "none" }}>
                  Request a quote →
                </Link>
                <Link href="/questionnaire" style={{ display: "block", marginTop: 16, fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--dim)", textDecoration: "none" }}>
                  Ready to plan? <span style={{ color: "var(--accent)" }}>Fill out the full website questionnaire →</span>
                </Link>
              </div>
            </div>

            {/* What to expect */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginTop: 24 }} className="steps-grid">
              {[
                { step: "01", title: "Discovery call", desc: "30 minutes to understand your business, goals, and timeline. Free, no obligation." },
                { step: "02", title: "Proposal + quote", desc: "Detailed scope, tech stack, timeline, and fixed price. No surprise invoices." },
                { step: "03", title: "Build & review", desc: "Regular check-ins. You see progress throughout, not just a final reveal." },
                { step: "04", title: "Launch + support", desc: "We deploy, handle DNS, and stay on for support. One point of contact." },
              ].map((s) => (
                <div key={s.step} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 8, padding: "24px 20px" }}>
                  <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, color: "var(--accent)", fontWeight: 600, marginBottom: 10 }}>{s.step}</div>
                  <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 18, fontWeight: 500, marginBottom: 6, color: "var(--foreground)" }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: "var(--dim)", lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── APP ADD-ON ── */}
        <section style={{ padding: "80px 0 120px", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
              <h2 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 48, fontWeight: 400, lineHeight: 1, letterSpacing: "-0.03em" }}>
                Max <em style={{ fontStyle: "italic", fontWeight: 300, color: "var(--accent)" }}>Package</em>
              </h2>
              <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--dim)", letterSpacing: "0.1em" }}>
                // iOS · ANDROID · BOTH
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 40 }} className="addons-grid">
              {ADDONS.map((a) => (
                <div key={a.title} style={{ background: a.free ? "linear-gradient(135deg, #1A1F0A 0%, #131315 100%)" : "var(--surface)", border: `1px solid ${a.free ? "var(--accent-dim)" : "var(--border)"}`, borderRadius: 8, padding: "28px 24px", position: "relative" }}>
                  {a.free && (
                    <div style={{ position: "absolute", top: -11, left: 20, background: "var(--accent)", color: "var(--background)", fontFamily: "var(--font-jetbrains),monospace", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 2, letterSpacing: "0.1em", whiteSpace: "nowrap" }}>
                      FREE ON QUALIFYING PLANS
                    </div>
                  )}
                  <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--accent)", marginBottom: 16, letterSpacing: "0.1em" }}>{a.icon}</div>
                  <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 22, fontWeight: 500, marginBottom: 6, color: "var(--foreground)" }}>{a.title}</div>
                  <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 32, fontWeight: 400, letterSpacing: "-0.02em", color: "var(--foreground)", marginBottom: 4 }}>
                    {a.price}<span style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--dim)" }}>{a.note}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--dim)", lineHeight: 1.6, marginTop: 12 }}>{a.desc}</div>
                  {a.free && (
                    <div style={{ marginTop: 16, fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--accent)", letterSpacing: "0.08em" }}>
                      ✦ {a.free}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXTRA ADD-ONS ── */}
        <section style={{ padding: "0 0 120px" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
            <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 11, color: "var(--dimmer)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 32 }}>
              // EXTRA ADD-ONS
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }} className="extras-grid">
              {EXTRA_ADDONS.map((a) => (
                <div key={a.name} style={{ background: a.highlight ? "rgba(212,255,58,0.05)" : "var(--surface)", border: `1px solid ${a.highlight ? "rgba(212,255,58,0.3)" : "var(--border)"}`, borderRadius: 8, padding: "24px" }}>
                  <div style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 18, fontWeight: 500, marginBottom: 6, color: "var(--foreground)" }}>{a.name}</div>
                  <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 16, color: "var(--accent)", marginBottom: 10, fontWeight: 600 }}>{a.price}</div>
                  <div style={{ fontSize: 13, color: "var(--dim)", lineHeight: 1.6 }}>{a.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section style={{ padding: "120px 0", textAlign: "center", borderTop: "1px solid var(--border)" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
            <h2 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: "clamp(40px,6vw,80px)", fontWeight: 400, lineHeight: 1, letterSpacing: "-0.03em", marginBottom: 24 }}>
              Not sure which<br />
              <em style={{ fontStyle: "italic", color: "var(--accent)", fontWeight: 300 }}>path is right?</em>
            </h2>
            <p style={{ color: "var(--dim)", fontSize: 18, maxWidth: 480, margin: "0 auto 48px" }}>
              Book a free 15-min call. No pitch, just a conversation about what you actually need.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/book" style={{ display: "inline-block", fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, padding: "14px 28px", borderRadius: 4, background: "var(--accent)", color: "var(--background)", fontWeight: 600, textDecoration: "none" }}>
                Book a free call →
              </Link>
              <Link href="/intake" style={{ display: "inline-block", fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, padding: "14px 28px", borderRadius: 4, background: "transparent", color: "var(--foreground)", border: "1px solid var(--dimmer)", textDecoration: "none" }}>
                Start intake form →
              </Link>
              <Link href="/questionnaire" style={{ display: "inline-block", fontFamily: "var(--font-jetbrains),monospace", fontSize: 13, padding: "14px 28px", borderRadius: 4, background: "transparent", color: "var(--foreground)", border: "1px solid var(--dimmer)", textDecoration: "none" }}>
                Website questionnaire →
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .custom-grid { grid-template-columns: 1fr !important; }
          .steps-grid { grid-template-columns: 1fr 1fr !important; }
          .addons-grid { grid-template-columns: repeat(2,1fr) !important; }
          .extras-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 600px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .addons-grid { grid-template-columns: 1fr !important; }
          .extras-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
