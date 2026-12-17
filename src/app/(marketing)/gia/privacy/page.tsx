import Nav from "@/components/marketing/Nav";
import Footer from "@/components/marketing/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gia Privacy | Techturi",
  description: "What Gia, Techturi's AI travel assistant, stores, who processes it, and how to delete it.",
};

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "What Gia stores",
    items: [
      "Your email address and sign-in, so you can get back into your account (by email link or GitHub).",
      "Your profile: name, home airports, airlines you want to skip, and any notes you write for Gia, such as loyalty programs or how you like to travel.",
      "Your trips: the flights you pick, places you stay, price watches, alerts, and the prices Gia found for you.",
      "Usage counts (searches and messages) so Gia can apply your plan's limits, plus an estimate of what your chats cost to run.",
      "If you turn on phone alerts, a push address for your device so alerts reach you.",
      "Your chats with Gia are kept on your device. Each message is also sent to Gia's AI model to get a reply.",
    ],
  },
  {
    title: "Who processes it",
    items: [
      "Supabase hosts Gia's database and sign-in.",
      "Vercel hosts the app.",
      "Anthropic runs Claude, the AI model that answers your chats, under its commercial API terms.",
      "SerpApi runs flight and hotel searches. It receives the routes and dates searched, not your name or email.",
      "Apple or Google deliver phone alerts if you turn them on.",
    ],
  },
  {
    title: "What Gia never does",
    items: [
      "Gia never books anything or pays for anything. You book directly with the airline or hotel.",
      "Gia never asks for, or logs into, your airline, hotel or loyalty accounts.",
      "Gia doesn't sell your data, show ads, or use advertising trackers.",
    ],
  },
  {
    title: "Your controls",
    items: [
      "Delete any trip in the app (Delete this trip). It removes the flights, watches and alerts Gia saved for it.",
      "Start a new chat or clear a chat from the chat screen; chats live on your device.",
      "Stop any price watch with one tap, and turn phone alerts off in your phone's settings.",
      "To delete your whole account and everything in it, contact us and we'll remove it.",
    ],
  },
];

export default function GiaPrivacyPage() {
  return (
    <>
      <Nav />
      <main style={{ position: "relative", zIndex: 1 }}>
        <section style={{ padding: "100px 0 60px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px" }}>
            <div style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--accent)", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 32, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 24, height: 1, background: "var(--accent)", display: "inline-block" }} />
              // Gia by Techturi
            </div>
            <h1 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: "clamp(44px,6vw,80px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-0.03em", marginBottom: 24 }}>
              Gia <em style={{ fontStyle: "italic", fontWeight: 300, color: "var(--accent)" }}>privacy.</em>
            </h1>
            <p style={{ fontSize: 18, color: "var(--dim)", lineHeight: 1.6, maxWidth: 640 }}>
              Gia is an invite-only AI travel assistant at{" "}
              <a href="https://gia.techturi.org" style={{ color: "var(--accent)" }}>gia.techturi.org</a>. It finds and compares
              flights and hotels and watches prices. This page explains what it keeps and how to remove it.
            </p>
            <p style={{ fontFamily: "var(--font-jetbrains),monospace", fontSize: 12, color: "var(--dim)", marginTop: 16 }}>Effective December 17, 2026</p>
          </div>
        </section>

        <section style={{ padding: "0 0 120px" }}>
          <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 32px", display: "grid", gap: 48 }}>
            {SECTIONS.map(s => (
              <div key={s.title} style={{ borderTop: "1px solid var(--border)", paddingTop: 28 }}>
                <h2 style={{ fontFamily: "var(--font-fraunces),serif", fontSize: 32, fontWeight: 400, marginBottom: 16 }}>{s.title}</h2>
                <ul style={{ display: "grid", gap: 12, paddingLeft: 20, color: "var(--dim)", fontSize: 17, lineHeight: 1.6 }}>
                  {s.items.map(i => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 28, color: "var(--dim)", fontSize: 17, lineHeight: 1.6 }}>
              Questions or a deletion request? <Link href="/contact" style={{ color: "var(--accent)" }}>Contact Techturi</Link>.
              If this policy changes, the date above changes with it.
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
