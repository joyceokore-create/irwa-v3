"use client";

import { motion, useInView, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import TokenFlowDiagram from "../components/TokenFlowDiagram";

// ── Brand ─────────────────────────────────────────────────────────────────────
const RED    = "#D42B27";
const PURPLE = "#7B4B9E";
const BLUE   = "#4E83B8";
const grad   = `linear-gradient(135deg, ${RED} 0%, ${PURPLE} 50%, ${BLUE} 100%)`;

// ── Data ──────────────────────────────────────────────────────────────────────
const PROJECT_TOKENS = [
  { ticker: "SER",  name: "Ecosystem Token", color: RED,    delay: 0.0, dur: 4.2 },
  { ticker: "MCR",  name: "Participation",   color: BLUE,   delay: 0.6, dur: 3.8 },
  { ticker: "BYT",  name: "Bean You",        color: BLUE,   delay: 1.2, dur: 4.5 },
  { ticker: "DALI", name: "Salvador Dalí",   color: PURPLE, delay: 0.3, dur: 4.1 },
  { ticker: "ZUT",  name: "Zut Island",      color: PURPLE, delay: 0.9, dur: 3.7 },
  { ticker: "EVM",  name: "EV Minerals",     color: RED,    delay: 1.5, dur: 4.4 },
];

const WHO_CAN = [
  {
    label: "Individuals", color: RED,
    items: ["Discover aligned initiatives", "Participate in causes", "Earn rewards from actions and engagement", "Move across projects freely"],
  },
  {
    label: "Projects & Initiatives", color: PURPLE,
    items: ["Launch within the ecosystem", "Access aligned communities", "Issue project tokens", "Build long-term participation"],
  },
  {
    label: "Organisations & Brands", color: BLUE,
    items: ["Engage values-aligned communities", "Reward participation instead of ads", "Access measurable impact"],
  },
];

const PARTICIPATE_STEPS = [
  { n: "01", title: "Join the ecosystem",      desc: "Through the App, the iRWA platform, or participating partners",              color: RED    },
  { n: "02", title: "Discover initiatives",    desc: "Explore projects aligned with your interests and values",                    color: PURPLE },
  { n: "03", title: "Participate",             desc: "Support, contribute, or engage in initiatives in different ways",            color: BLUE   },
  { n: "04", title: "Receive ecosystem value", desc: "Participation is recorded and linked to ecosystem tokens and benefits",      color: RED    },
  { n: "05", title: "Move freely",             desc: "Reallocate your participation across projects anytime",                      color: PURPLE },
];

const CYCLE_STEPS = [
  { label: "Participation",      sub: "Actions, contributions, engagement",      color: RED    },
  { label: "Value Captured",     sub: "Financial + non-financial",               color: PURPLE },
  { label: "Rewards Generated",  sub: "Tokens and benefits",                     color: BLUE   },
  { label: "Value Circulates",   sub: "Across all projects",                     color: RED    },
  { label: "Ecosystem Grows",    sub: "Ongoing participation strengthens",        color: PURPLE },
];

const REWARD_TIERS = [
  { tier: "Entry",    color: BLUE,   items: ["Brand discounts", "Ecosystem reward points", "Digital rewards card"] },
  { tier: "Mid-Tier", color: PURPLE, items: ["Partner experiences", "Periodic prize draws", "Cause-specific benefits"] },
  { tier: "VIP",      color: RED,    items: ["Quarterly impact trips", "Sponsored travel & stays", "On-site project visits"] },
];

const IMPACT_STATS = [
  { end: 4,  suffix: "+", label: "Projects Live",      color: RED    },
  { end: 17, suffix: "",  label: "Sectors Covered",    color: PURPLE },
  { end: 8,  suffix: "+", label: "Countries with SER", color: BLUE   },
  { end: 15, suffix: "",  label: "Years of Research",  color: RED    },
];

const WHO_FOR = [
  { role: "Individuals",                color: RED,    desc: "Express your values, participate in initiatives, and be recognised for your contribution." },
  { role: "Projects & Initiatives",     color: PURPLE, desc: "Launch, grow, and connect with aligned communities." },
  { role: "Corporates & Brands",        color: BLUE,   desc: "Engage communities through participation and measurable impact." },
  { role: "Governments & Institutions", color: RED,    desc: "Access transparent frameworks for tracking social and environmental outcomes." },
  { role: "Organisations & NGOs",       color: PURPLE, desc: "Scale initiatives and collaborate within a global ecosystem." },
];

const DATA_COLS = [
  {
    title: "Principles", color: RED,
    items: ["Fully opt-in — you decide what is shared", "Transparent and revocable at any time", "GDPR-compliant and privacy-first", "Clear purpose for all data usage"],
  },
  {
    title: "Benefits", color: PURPLE,
    items: ["More relevant project recommendations", "Additional ecosystem benefits for participation", "Better alignment with communities and initiatives"],
  },
  {
    title: "Usage", color: BLUE,
    items: ["Aggregated and anonymised insights only", "Used to improve ecosystem experience", "Never shared without explicit consent"],
  },
];

const CTA_ITEMS = [
  { title: "Join the Ecosystem",  sub: "Get started",            desc: "Start participating in causes that matter to you and earn ecosystem value.",                  cta: "Get Started →",   color: RED,    href: "#" },
  { title: "Bring a Project",     sub: "Build within iRWA",      desc: "Launch your initiative inside the ecosystem and access aligned communities.",                  cta: "Build with Us →", color: PURPLE, href: "#" },
  { title: "Partner with Us",     sub: "Collaborate",            desc: "Engage communities through participation as a brand, organisation, or institution.",           cta: "Get in Touch →",  color: BLUE,   href: "/#cta" },
];

// ── Small shared components ───────────────────────────────────────────────────
function Pill({ label, dotColor = grad }: { label: string; dotColor?: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/75"
      style={{ borderColor: "rgba(255,255,255,0.11)", background: "rgba(255,255,255,0.05)" }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: dotColor }} />
      {label}
    </span>
  );
}

function CheckItem({ text, color }: { text: string; color: string }) {
  return (
    <li className="flex items-start gap-3">
      <div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full flex items-center justify-center"
        style={{ background: `${color}25`, border: `1px solid ${color}50` }}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path d="M2 5l2.5 2.5L8 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className="text-white/72 text-sm leading-relaxed">{text}</span>
    </li>
  );
}

function CountUp({ end, suffix = "", color }: { end: number; suffix?: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const steps = 50;
    const timer = setInterval(() => {
      frame++;
      setCount(Math.round((end / steps) * frame));
      if (frame >= steps) clearInterval(timer);
    }, 1400 / steps);
    return () => clearInterval(timer);
  }, [inView, end]);
  return (
    <span ref={ref} className="text-3xl md:text-4xl font-black tracking-tight tabular-nums" style={{ color }}>
      {count}{suffix}
    </span>
  );
}

function TokenOrb({ t, rm }: { t: typeof PROJECT_TOKENS[0]; rm: boolean }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2.5 flex-shrink-0 snap-center"
      animate={rm ? {} : { y: [0, -11, 0] }}
      transition={{ duration: t.dur, repeat: Infinity, ease: "easeInOut", delay: t.delay }}
    >
      <div className="relative flex items-center justify-center">
        {!rm && (
          <motion.div className="absolute rounded-full"
            style={{ width: 78, height: 78, border: `1px solid ${t.color}52` }}
            animate={{ scale: [1, 1.65, 1], opacity: [0.30, 0, 0.30] }}
            transition={{ duration: t.dur * 0.75, repeat: Infinity, delay: t.delay + 0.6 }} />
        )}
        <div className="w-[62px] h-[62px] rounded-full flex items-center justify-center"
          style={{
            background: `radial-gradient(circle at 36% 36%, ${t.color}55 0%, ${t.color}1C 65%, transparent 100%)`,
            border: `1.5px solid ${t.color}55`,
            boxShadow: `0 0 24px ${t.color}35, 0 0 8px ${t.color}1C inset`,
          }}>
          <span className="text-[9px] font-black tracking-widest" style={{ color: t.color }}>{t.ticker}</span>
        </div>
      </div>
      <span className="text-[10px] font-medium text-white/72 tracking-wide text-center leading-tight" style={{ maxWidth: 70 }}>
        {t.name}
      </span>
    </motion.div>
  );
}

// ── Whitepaper Modal ──────────────────────────────────────────────────────────
const WP_CHAPTERS = [
  { n: "Intro", title: "Movement of Value & Token Architecture", color: RED,    summary: "Establishes the core thesis: value in the modern economy is increasingly intangible — reputation, trust, participation, and alignment. iRWA introduces a framework to capture, measure, and tokenise these intangible assets, shifting the paradigm from transactions to meaningful participation." },
  { n: "01",    title: "Business Model",                         color: PURPLE, summary: "Outlines how iRWA generates and distributes value across the ecosystem. The model is built around participation-based revenue rather than extractive monetisation — projects, brands, and individuals all contribute to and benefit from a shared value pool." },
  { n: "02",    title: "Product Structure (Website & App)",      color: BLUE,   summary: "Details the two-layer product: the public-facing website as an entry point for discovery and education, and the iRWA App as the primary participation interface. The App enables onboarding, project discovery, token management, and reward redemption." },
  { n: "03",    title: "Token Architecture & Participation",     color: RED,    summary: "Describes the multi-token system: SER (ecosystem token), MCR (participation and governance), and project-specific tokens. Each token plays a distinct role in capturing participation value and enabling free movement across initiatives within the ecosystem." },
  { n: "04",    title: "Ecosystem Governance",                   color: PURPLE, summary: "Defines how decisions are made within iRWA. Governance is structured around the MCR token, giving active participants a voice in ecosystem direction. It balances decentralised input with operational clarity to ensure the ecosystem remains aligned and accountable." },
  { n: "05",    title: "Marketing & Growth Strategy",            color: BLUE,   summary: "Sets out the go-to-market approach: community-led growth through values-aligned networks, strategic partnerships, and organic amplification. Growth is tied to genuine participation rather than paid acquisition, ensuring the ecosystem expands with aligned contributors." },
  { n: "06",    title: "ESG & Institutional Positioning",        color: RED,    summary: "Positions iRWA as a credible ESG infrastructure layer for institutions, governments, and corporates. The Social Earnings Ratio® (SER) provides a measurable, auditable framework for social and environmental impact — making iRWA relevant to regulated and impact-focused organisations." },
  { n: "07",    title: "Revenue Model",                         color: PURPLE, summary: "Breaks down the revenue streams that sustain the ecosystem: project onboarding fees, brand participation packages, data insight products, and token-based mechanisms. Revenue is designed to circulate back into the ecosystem rather than extracting value from participants." },
  { n: "08",    title: "Development Roadmap",                    color: BLUE,   summary: "Presents the phased build-out of iRWA: from current live projects and core infrastructure to expanded App features, institutional integrations, and global ecosystem reach. Each phase is tied to participation milestones rather than arbitrary timelines." },
  { n: "09",    title: "Long-Term Vision",                       color: RED,    summary: "Articulates the 10–15 year horizon: a globally distributed participation economy where intangible value is as tradeable and recognised as financial capital. iRWA aims to become the foundational infrastructure for values-aligned economic activity across individuals, projects, and institutions." },
];

function WhitepaperModal({ onClose }: { onClose: () => void }) {
  const [openChapter, setOpenChapter] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: "rgba(4,8,18,0.88)", backdropFilter: "blur(18px)" }} />

      {/* Panel */}
      <motion.div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl"
        style={{ background: "rgba(10,16,32,0.97)", border: "1px solid rgba(255,255,255,0.10)", boxShadow: `0 0 120px ${RED}25, 0 0 60px ${BLUE}18, 0 32px 80px rgba(0,0,0,0.7)` }}
        initial={{ opacity: 0, scale: 0.92, y: 32 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top gradient bar */}
        <div className="absolute top-0 inset-x-0 h-[2px] rounded-t-3xl" style={{ background: grad }} />

        {/* Ambient glow blobs */}
        <div className="absolute pointer-events-none" style={{ top: -80, left: -80, width: 320, height: 280, background: `radial-gradient(circle, ${RED} 0%, transparent 65%)`, opacity: 0.08, filter: "blur(60px)" }} />
        <div className="absolute pointer-events-none" style={{ bottom: -60, right: -60, width: 280, height: 240, background: `radial-gradient(circle, ${BLUE} 0%, transparent 65%)`, opacity: 0.07, filter: "blur(60px)" }} />

        <div className="relative p-7 md:p-10">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.08] transition-all duration-200"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>

          {/* Header */}
          <div className="flex items-start gap-5 mb-8">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${RED}30, ${PURPLE}20)`, border: `1px solid ${RED}40` }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.15em]"
                  style={{ background: `${RED}20`, color: RED, border: `1px solid ${RED}40` }}>
                  v17.2.3
                </span>
                <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-[0.15em]"
                  style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.10)" }}>
                  27 April 2026
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white tracking-tight leading-tight">
                iRWA Whitepaper
              </h2>
              <p className="text-white/55 text-sm mt-1 leading-relaxed">
                The complete framework for intangible real-world assets — tokenisation, measurement, and the participation economy.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full mb-7" style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.08), transparent)" }} />

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { value: "17", label: "Sectors", color: RED    },
              { value: "9",  label: "Chapters", color: PURPLE },
              { value: "15", label: "Years Research", color: BLUE },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl p-3.5 text-center"
                style={{ background: `${s.color}0d`, border: `1px solid ${s.color}28` }}>
                <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
                <p className="text-white/55 text-[10px] uppercase tracking-widest font-semibold mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Chapters */}
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40 mb-4">Contents</p>
          <div className="flex flex-col gap-2 mb-8">
            {WP_CHAPTERS.map((ch, i) => {
              const isOpen = openChapter === ch.n;
              return (
                <motion.div key={ch.n}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.06 }}
                  className="rounded-xl overflow-hidden"
                  style={{ background: isOpen ? `${ch.color}0d` : "rgba(255,255,255,0.04)", border: `1px solid ${isOpen ? ch.color + "35" : "rgba(255,255,255,0.07)"}`, transition: "background 0.2s, border-color 0.2s" }}
                >
                  <button
                    onClick={() => setOpenChapter(isOpen ? null : ch.n)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-[10px] font-black flex-shrink-0 w-8" style={{ color: ch.color }}>{ch.n}</span>
                    <span className="text-white/80 text-sm leading-tight flex-1">{ch.title}</span>
                    <motion.svg
                      width="12" height="12" viewBox="0 0 12 12" fill="none"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0 opacity-40"
                    >
                      <path d="M2 4l4 4 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-[13px] text-white/55 leading-relaxed" style={{ paddingLeft: "3.25rem" }}>
                          {ch.summary}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="/assets/iRWA Whitepaper 17.2.3 (27 April 2026).pdf"
              download
              className="flex-1 relative inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 font-bold text-white text-sm tracking-wide hover:opacity-90 hover:scale-[1.02] transition-all duration-200 overflow-hidden"
              style={{ background: grad, boxShadow: `0 0 32px ${RED}35, 0 8px 24px rgba(0,0,0,0.35)` }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="7 10 12 15 17 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Download PDF
            </a>
            <a
              href="mailto:olinga.taeed@cceg.org.uk?subject=iRWA Whitepaper Request"
              className="flex-1 inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 font-semibold text-white/80 text-sm tracking-wide hover:text-white hover:bg-white/[0.07] transition-all duration-200"
              style={{ border: "1px solid rgba(255,255,255,0.13)", background: "rgba(255,255,255,0.04)" }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Request by Email
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function EcosystemPage() {
  const rm = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const [whitepaperOpen, setWhitepaperOpen] = useState(false);
  const closeWhitepaper = useCallback(() => setWhitepaperOpen(false), []);

  // How It Works interactive cycle
  const [activeStep, setActiveStep] = useState(0);
  const [cyclePaused, setCyclePaused] = useState(false);
  const [dotAngle, setDotAngle] = useState(-90); // tracks cumulative clockwise rotation
  const pauseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeStepRef = useRef(0);
  activeStepRef.current = activeStep;
  useEffect(() => {
    if (cyclePaused || rm) return;
    const t = setInterval(() => {
      setActiveStep(s => (s + 1) % CYCLE_STEPS.length);
      setDotAngle(a => a + 72);
    }, 2600);
    return () => clearInterval(t);
  }, [cyclePaused, rm]);
  const handleCycleClick = (i: number) => {
    const cur = activeStepRef.current;
    if (i === cur) return;
    const stepsForward = (i - cur + CYCLE_STEPS.length) % CYCLE_STEPS.length;
    setDotAngle(a => a + stepsForward * 72);
    setActiveStep(i);
    setCyclePaused(true);
    if (pauseTimer.current) clearTimeout(pauseTimer.current);
    pauseTimer.current = setTimeout(() => setCyclePaused(false), 6000);
  };

  // How You Participate auto-advance
  const [activeParticipate, setActiveParticipate] = useState(0);
  const [participatePaused, setParticipatePaused] = useState(false);
  const participatePauseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeParticipateRef = useRef(0);
  activeParticipateRef.current = activeParticipate;
  useEffect(() => {
    if (participatePaused || rm) return;
    const t = setInterval(() => setActiveParticipate(s => (s + 1) % PARTICIPATE_STEPS.length), 3200);
    return () => clearInterval(t);
  }, [participatePaused, rm]);
  const handleParticipateClick = (i: number) => {
    setActiveParticipate(i);
    setParticipatePaused(true);
    if (participatePauseTimer.current) clearTimeout(participatePauseTimer.current);
    participatePauseTimer.current = setTimeout(() => setParticipatePaused(false), 8000);
  };

  // Rewards active tier
  const [activeTier, setActiveTier] = useState(0);

  return (
    <div className="relative overflow-x-hidden" style={{ background: "#0c1525", minHeight: "100vh" }}>

      {/* ── Fixed background ────────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {rm ? (
          <div style={{ position: "absolute", top: -200, left: -200, width: 820, height: 720, background: "radial-gradient(circle, #D42B27 0%, transparent 65%)", opacity: 0.12, filter: "blur(90px)" }} />
        ) : (
          <motion.div
            style={{ position: "absolute", top: -200, left: -200, width: 820, height: 720, background: "radial-gradient(circle, #D42B27 0%, transparent 65%)", opacity: 0.12, filter: "blur(90px)" }}
            animate={{ x: [0, 55, 0], y: [0, 35, 0] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
        )}
        {rm ? (
          <div style={{ position: "absolute", top: -120, right: -200, width: 820, height: 720, background: "radial-gradient(circle, #4E83B8 0%, transparent 65%)", opacity: 0.10, filter: "blur(110px)" }} />
        ) : (
          <motion.div
            style={{ position: "absolute", top: -120, right: -200, width: 820, height: 720, background: "radial-gradient(circle, #4E83B8 0%, transparent 65%)", opacity: 0.10, filter: "blur(110px)" }}
            animate={{ x: [0, -45, 0], y: [0, 40, 0] }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }} />
        )}
        <div style={{ position: "absolute", top: "40%", left: "18%", width: 650, height: 550, background: "radial-gradient(circle, #7B4B9E 0%, transparent 65%)", opacity: 0.07, filter: "blur(120px)" }} />
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: "72px 72px" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 20%, rgba(12,21,37,0.55) 100%)" }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <SiteHeader currentPath="/ecosystem" />

        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section className="flex items-center justify-center px-5 pt-28 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-4xl mx-auto text-center space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/72"
              style={{ borderColor: "rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)" }}>
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: grad }} />
              The iRWA Ecosystem
            </span>

            <h1 className="text-[2.6rem] sm:text-[3.5rem] md:text-[4.8rem] lg:text-[5.8rem] font-black tracking-tight leading-[1.0] text-white">
              One ecosystem.{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>Total value.</span>
              <br />Real participation.
            </h1>

            <p className="text-white/80 text-base md:text-xl leading-relaxed max-w-2xl mx-auto">
              Financial and non-financial value — captured, rewarded, and put back into motion.
            </p>
            <p className="text-sm font-bold uppercase tracking-[0.2em] bg-clip-text text-transparent" style={{ backgroundImage: grad }}>
              Give back and get more.
            </p>
          </motion.div>
        </section>

        {/* ── WHITEPAPER BUTTON ───────────────────────────────────────────── */}
        <section className="pb-16 px-5 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="inline-flex"
          >
            <div className="relative inline-flex">
              {!rm && (
                <motion.div className="absolute inset-0 rounded-2xl" style={{ background: grad }}
                  animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.15, 0.55] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }} />
              )}
              <button
                type="button"
                onClick={() => setWhitepaperOpen(true)}
                className="relative inline-flex items-center gap-3 rounded-2xl px-8 py-4 font-bold text-white text-base md:text-lg tracking-wide hover:opacity-90 hover:scale-[1.03] transition-all duration-200 cursor-pointer"
                style={{ background: grad, boxShadow: `0 0 48px ${RED}45, 0 0 24px ${BLUE}30, 0 8px 32px rgba(0,0,0,0.40)` }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                iRWA Whitepaper #17
                <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em]"
                  style={{ background: "rgba(255,255,255,0.25)", color: "white" }}>New</span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* ── WHAT WE DO ──────────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto relative rounded-3xl p-7 md:p-12 overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(28px)", boxShadow: `0 0 80px ${PURPLE}0a, 0 8px 48px rgba(0,0,0,0.28)` }}
          >
            <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-3xl" style={{ background: grad, opacity: 0.5 }} />
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="text-center space-y-3">
                <Pill label="What We Do" />
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Built for{" "}
                  <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>total value.</span>
                </h2>
              </div>
              <div className="space-y-4">
                <p className="text-white/72 text-base md:text-lg leading-relaxed">
                  iRWA is a unified ecosystem that enables participation across real-world initiatives — connecting individuals, organisations, and projects within a shared system. It was originally designed in 2018 and articulated in <a href="https://ccegblockchain.com/2018/07/27/the-seratio-ecosphere/" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:opacity-80 transition-opacity">English</a> and in <a href="https://ccegblockchain.com/2018/07/29/seratio%e7%94%9f%e6%80%81%e5%9c%88/" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:opacity-80 transition-opacity">Chinese</a>.
                </p>
                <p className="text-white/72 text-base md:text-lg leading-relaxed">
                  It goes beyond traditional models by recognising and capturing both financial and non-financial value, making participation measurable, transferable, and meaningful.
                </p>
                <p className="text-white/72 text-base md:text-lg leading-relaxed">
                  From contributing to projects to supporting communities and engaging in everyday actions, iRWA transforms participation into a structured, rewarded, and continuously circulating form of value.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── WHAT YOU CAN DO ─────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="What You Can Do" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                One platform.{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,${RED},${PURPLE})` }}>Every role.</span>
              </h2>
            </motion.div>

            {/* Tab selector */}
            <div className="flex justify-center">
              <div className="flex gap-1 p-1 rounded-2xl flex-wrap justify-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}>
                {WHO_CAN.map((tab, i) => (
                  <button key={tab.label} onClick={() => setActiveTab(i)}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 whitespace-nowrap"
                    style={{
                      color: activeTab === i ? "white" : "rgba(255,255,255,0.45)",
                      background: activeTab === i ? `${tab.color}22` : "transparent",
                      border: activeTab === i ? `1px solid ${tab.color}40` : "1px solid transparent",
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl p-7 md:p-10 overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${WHO_CAN[activeTab].color}22`, backdropFilter: "blur(16px)" }}
            >
              <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-3xl"
                style={{ background: `linear-gradient(90deg,${WHO_CAN[activeTab].color},${WHO_CAN[activeTab].color}22)` }} />
              <ul className="grid sm:grid-cols-2 gap-4">
                {WHO_CAN[activeTab].items.map((item, i) => (
                  <motion.div key={item}
                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}>
                    <CheckItem text={item} color={WHO_CAN[activeTab].color} />
                  </motion.div>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ── HOW YOU PARTICIPATE ─────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="How You Participate" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                Simple entry.{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,${PURPLE},${BLUE})` }}>Flexible participation.</span>
              </h2>
            </motion.div>

            {/* Progress bar */}
            <div className="flex items-center gap-0 max-w-lg mx-auto">
              {PARTICIPATE_STEPS.map((step, i) => (
                <div key={i} className="flex items-center flex-1">
                  <button
                    onClick={() => handleParticipateClick(i)}
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black transition-all duration-300 cursor-pointer"
                    style={{
                      background: i <= activeParticipate ? step.color : `${step.color}20`,
                      border: `1.5px solid ${step.color}`,
                      color: i <= activeParticipate ? "white" : step.color,
                      boxShadow: i === activeParticipate ? `0 0 14px ${step.color}70` : "none",
                      transform: i === activeParticipate ? "scale(1.2)" : "scale(1)",
                    }}
                  >
                    {i < activeParticipate ? (
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    ) : String(i + 1)}
                  </button>
                  {i < PARTICIPATE_STEPS.length - 1 && (
                    <div className="flex-1 h-px mx-1 transition-all duration-500"
                      style={{ background: i < activeParticipate ? PARTICIPATE_STEPS[i].color : "rgba(255,255,255,0.12)" }} />
                  )}
                </div>
              ))}
            </div>

            {/* Auto-play status */}
            <p className="text-center text-white/55 text-[10px]">
              {participatePaused ? "Tap any step to jump · auto-resumes shortly" : "Auto-playing · tap any step to focus"}
            </p>

            {/* Active step detail */}
            <motion.div
              key={activeParticipate}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl p-6 md:p-8 overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${PARTICIPATE_STEPS[activeParticipate].color}30`, backdropFilter: "blur(16px)" }}
            >
              <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl"
                style={{ background: `linear-gradient(90deg,${PARTICIPATE_STEPS[activeParticipate].color},${PARTICIPATE_STEPS[activeParticipate].color}22)` }} />
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm"
                  style={{ background: `${PARTICIPATE_STEPS[activeParticipate].color}25`, border: `1px solid ${PARTICIPATE_STEPS[activeParticipate].color}50`, color: PARTICIPATE_STEPS[activeParticipate].color }}>
                  {PARTICIPATE_STEPS[activeParticipate].n}
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-lg mb-1">{PARTICIPATE_STEPS[activeParticipate].title}</p>
                  <p className="text-white/78 text-sm leading-relaxed">{PARTICIPATE_STEPS[activeParticipate].desc}</p>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-white/30 text-xs">
                  {activeParticipate + 1} / {PARTICIPATE_STEPS.length}
                </div>
              </div>
            </motion.div>

            {/* All steps — compact grid below */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {PARTICIPATE_STEPS.map((step, i) => (
                <motion.button key={step.n}
                  onClick={() => handleParticipateClick(i)}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.4, delay: rm ? 0 : i * 0.08 }}
                  className={`relative rounded-xl p-4 text-left overflow-hidden transition-all duration-200${i === 4 ? " sm:col-span-2 lg:col-span-1" : ""}`}
                  style={{
                    background: activeParticipate === i ? `${step.color}15` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activeParticipate === i ? step.color + "50" : "rgba(255,255,255,0.07)"}`,
                    cursor: "pointer",
                  }}
                >
                  <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-xl"
                    style={{ background: activeParticipate === i ? step.color : "transparent" }} />
                  <p className="text-[10px] font-black mb-1" style={{ color: step.color }}>{step.n}</p>
                  <p className="text-white/72 text-xs font-semibold leading-tight">{step.title}</p>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ────────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="How It Works" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                A continuous{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>participation cycle.</span>
              </h2>
              <p className="text-white/72 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                The ecosystem operates as a self-reinforcing loop — every action strengthens the whole.
              </p>
            </motion.div>

            {/* Desktop circular diagram — animated */}
            <div className="hidden md:block">
              <div className="relative mx-auto select-none" style={{ maxWidth: 560, aspectRatio: "1 / 1" }}>
                <svg viewBox="0 0 520 520" className="absolute inset-0 w-full h-full" aria-hidden>
                  <defs>
                    <radialGradient id="cyc-g" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={CYCLE_STEPS[activeStep].color} stopOpacity="0.22" />
                      <stop offset="100%" stopColor={CYCLE_STEPS[activeStep].color} stopOpacity="0" />
                    </radialGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>

                  {/* Dim arc segments for all 5 steps */}
                  {CYCLE_STEPS.map((step, i) => {
                    const a1 = (-90 + i * 72) * (Math.PI / 180);
                    const a2 = (-90 + (i + 1) * 72) * (Math.PI / 180);
                    const x1 = 260 + 190 * Math.cos(a1), y1 = 260 + 190 * Math.sin(a1);
                    const x2 = 260 + 190 * Math.cos(a2), y2 = 260 + 190 * Math.sin(a2);
                    return (
                      <path key={i}
                        d={`M ${x1} ${y1} A 190 190 0 0 1 ${x2} ${y2}`}
                        fill="none" stroke={step.color} strokeWidth="1.5" strokeOpacity="0.12" />
                    );
                  })}

                  {/* Active arc — animated draw-on */}
                  {(() => {
                    const i = activeStep;
                    const a1 = (-90 + i * 72) * (Math.PI / 180);
                    const a2 = (-90 + ((i + 1) % CYCLE_STEPS.length) * 72) * (Math.PI / 180);
                    const x1 = 260 + 190 * Math.cos(a1), y1 = 260 + 190 * Math.sin(a1);
                    const x2 = 260 + 190 * Math.cos(a2), y2 = 260 + 190 * Math.sin(a2);
                    return (
                      <motion.path
                        key={`arc-${activeStep}`}
                        d={`M ${x1} ${y1} A 190 190 0 0 1 ${x2} ${y2}`}
                        fill="none"
                        stroke={CYCLE_STEPS[activeStep].color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        strokeDasharray="239"
                        initial={{ strokeDashoffset: 239 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 0.75, ease: "easeOut" }}
                      />
                    );
                  })()}

                  {/* Spoke lines — active one brighter */}
                  {CYCLE_STEPS.map((step, i) => {
                    const a = (-90 + i * 72) * (Math.PI / 180);
                    return (
                      <line key={i}
                        x1="260" y1="260"
                        x2={260 + 190 * Math.cos(a)}
                        y2={260 + 190 * Math.sin(a)}
                        stroke={step.color}
                        strokeWidth={i === activeStep ? 1.2 : 0.6}
                        strokeOpacity={i === activeStep ? 0.45 : 0.12}
                        strokeDasharray="4 4" />
                    );
                  })}

                  {/* Inner hub glow */}
                  <circle cx="260" cy="260" r="52" fill="url(#cyc-g)" />
                  <motion.circle cx="260" cy="260" r="52" fill="none"
                    stroke={CYCLE_STEPS[activeStep].color} strokeWidth="1" strokeOpacity="0.35" strokeDasharray="3 4"
                    animate={rm ? {} : { rotate: [0, 360] }}
                    style={{ transformOrigin: "260px 260px" }}
                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }} />

                  {/* Node glow rings — pulsing on active */}
                  {CYCLE_STEPS.map((step, i) => {
                    const a = (-90 + i * 72) * (Math.PI / 180);
                    const nx = 260 + 190 * Math.cos(a), ny = 260 + 190 * Math.sin(a);
                    return (
                      <motion.circle key={i} cx={nx} cy={ny}
                        r={i === activeStep ? 18 : 10}
                        fill={step.color}
                        opacity={i === activeStep ? 0.22 : 0.05}
                        initial={false}
                        animate={!rm && i === activeStep
                          ? { r: [16, 26, 16], opacity: [0.22, 0.04, 0.22] }
                          : { r: i === activeStep ? 18 : 10, opacity: i === activeStep ? 0.22 : 0.05 }}
                        transition={!rm && i === activeStep
                          ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                          : { duration: 0.3 }} />
                    );
                  })}

                  {/* Node dots */}
                  {CYCLE_STEPS.map((step, i) => {
                    const a = (-90 + i * 72) * (Math.PI / 180);
                    const nx = 260 + 190 * Math.cos(a), ny = 260 + 190 * Math.sin(a);
                    return (
                      <motion.circle key={i} cx={nx} cy={ny}
                        r={i === activeStep ? 7 : 4}
                        opacity={i === activeStep ? 1 : 0.45}
                        initial={false}
                        animate={{ r: i === activeStep ? 7 : 4, opacity: i === activeStep ? 1 : 0.45 }}
                        transition={{ duration: 0.35 }}
                        fill={step.color} />
                    );
                  })}

                  {/* Traveling dot rotating clockwise around the ring */}
                  {!rm && (
                    <motion.g
                      animate={{ rotate: dotAngle }}
                      style={{ transformOrigin: "260px 260px" }}
                      transition={{ duration: 0.75, ease: "easeInOut" }}
                    >
                      {/* Glow halo */}
                      <circle cx="260" cy="70" r="12" fill={CYCLE_STEPS[activeStep].color} opacity="0.18" />
                      {/* Main dot */}
                      <circle cx="260" cy="70" r="6" fill={CYCLE_STEPS[activeStep].color} filter="url(#glow)" />
                      {/* Arrow chevron ahead of dot */}
                      <path
                        d="M 260 56 L 264 63 L 260 61 L 256 63 Z"
                        fill={CYCLE_STEPS[activeStep].color} opacity="0.7"
                      />
                    </motion.g>
                  )}
                </svg>

                {/* Center hub */}
                <motion.div
                  style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 10 }}
                  animate={rm ? {} : { scale: [1, 1.04, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div style={{
                    width: 90, height: 90, borderRadius: "50%",
                    background: "rgba(4,8,18,0.94)",
                    border: `1.5px solid ${CYCLE_STEPS[activeStep].color}60`,
                    boxShadow: `0 0 32px ${CYCLE_STEPS[activeStep].color}45`,
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center",
                    transition: "border-color 0.4s, box-shadow 0.4s",
                  }}>
                    <span style={{ fontSize: 13, fontWeight: 900, color: "#fff" }}>iRWA</span>
                    <span style={{ fontSize: 7.5, color: CYCLE_STEPS[activeStep].color, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 2, transition: "color 0.4s" }}>Ecosystem</span>
                  </div>
                </motion.div>

                {/* Clickable node labels */}
                {CYCLE_STEPS.map((step, i) => {
                  const a = (-90 + i * 72) * (Math.PI / 180);
                  const nx = 260 + 190 * Math.cos(a), ny = 260 + 190 * Math.sin(a);
                  const isActive = i === activeStep;
                  return (
                    <motion.div key={i}
                      style={{ position: "absolute", left: `${(nx / 520) * 100}%`, top: `${(ny / 520) * 100}%`, transform: "translate(-50%,-50%)", zIndex: 8, cursor: "pointer" }}
                      animate={{ scale: isActive ? 1.12 : 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 24 }}
                      onClick={() => handleCycleClick(i)}
                    >
                      <div style={{
                        padding: "7px 13px", borderRadius: 20,
                        background: isActive ? "rgba(4,8,18,0.97)" : "rgba(4,8,18,0.82)",
                        border: `1px solid ${step.color}${isActive ? "65" : "30"}`,
                        backdropFilter: "blur(12px)",
                        boxShadow: isActive ? `0 0 28px ${step.color}55, 0 0 8px ${step.color}30` : `0 0 8px ${step.color}18`,
                        whiteSpace: "nowrap", textAlign: "center", maxWidth: 136,
                        transition: "all 0.35s",
                      }}>
                        <motion.div
                          style={{ width: 6, height: 6, borderRadius: "50%", background: step.color, margin: "0 auto 4px" }}
                          animate={!rm && isActive ? { scale: [1, 1.5, 1] } : { scale: 1 }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                        />
                        <p style={{ fontSize: 10, fontWeight: 800, color: step.color, letterSpacing: "0.05em", opacity: isActive ? 1 : 0.55 }}>{step.label}</p>
                        <p style={{ fontSize: 8, color: `rgba(255,255,255,${isActive ? 0.72 : 0.52})`, marginTop: 2, whiteSpace: "normal", lineHeight: 1.4 }}>{step.sub}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Active step info panel */}
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-4 max-w-sm mx-auto text-center space-y-2"
              >
                <p className="text-white/80 text-sm font-semibold">{CYCLE_STEPS[activeStep].label}</p>
                <p className="text-white/65 text-xs leading-relaxed">{CYCLE_STEPS[activeStep].sub}</p>
                {/* Step dots */}
                <div className="flex justify-center gap-1.5 pt-1">
                  {CYCLE_STEPS.map((s, i) => (
                    <button key={i} onClick={() => handleCycleClick(i)}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === activeStep ? 20 : 6,
                        height: 6,
                        background: i === activeStep ? CYCLE_STEPS[activeStep].color : "rgba(255,255,255,0.18)",
                      }}
                    />
                  ))}
                </div>
                <p className="text-white/25 text-[10px]">
                  {cyclePaused ? "Auto-play paused · click any node to jump" : "Auto-playing · click any node to focus"}
                </p>
              </motion.div>
            </div>

            {/* Mobile — animated vertical timeline */}
            <div className="md:hidden">
              <div className="relative pl-12">
                {CYCLE_STEPS.map((step, i) => (
                  <div key={i} className="relative">
                    {/* Connecting segment to next node */}
                    {i < CYCLE_STEPS.length - 1 && (
                      <div className="absolute left-[-28px] top-8 w-0.5 h-full transition-colors duration-500"
                        style={{ background: i < activeStep ? `linear-gradient(to bottom, ${step.color}, ${CYCLE_STEPS[i+1].color})` : "rgba(255,255,255,0.10)" }} />
                    )}
                    <button
                      onClick={() => handleCycleClick(i)}
                      className="relative flex items-start gap-4 py-3.5 w-full text-left group"
                    >
                      {/* Node circle */}
                      <div
                        className="absolute left-[-36px] top-3 w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black z-10 transition-all duration-300"
                        style={{
                          background: i < activeStep ? step.color : i === activeStep ? step.color : `${step.color}20`,
                          border: `2px solid ${step.color}`,
                          color: i <= activeStep ? "white" : step.color,
                          boxShadow: i === activeStep ? `0 0 18px ${step.color}70` : "none",
                          transform: i === activeStep ? "scale(1.18)" : "scale(1)",
                        }}
                      >
                        {i < activeStep ? (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6l2.5 2.5L9.5 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        ) : String(i + 1)}
                      </div>
                      {/* Content */}
                      <motion.div
                        className="flex-1 min-h-[2.5rem]"
                        animate={{ opacity: i === activeStep ? 1 : 0.48 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="text-white font-semibold text-sm leading-snug"
                          style={{ color: i === activeStep ? "white" : "rgba(255,255,255,0.72)" }}>
                          {step.label}
                        </p>
                        <motion.div
                          initial={false}
                          animate={{ height: i === activeStep ? "auto" : 0, opacity: i === activeStep ? 1 : 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: "hidden" }}
                        >
                          <p className="text-white/78 text-xs mt-1 leading-relaxed">{step.sub}</p>
                          <div className="mt-2 h-px w-full" style={{ background: `linear-gradient(90deg, ${step.color}60, transparent)` }} />
                        </motion.div>
                      </motion.div>
                    </button>
                  </div>
                ))}
              </div>
              {/* Step dots + status */}
              <div className="flex justify-center gap-2 mt-4">
                {CYCLE_STEPS.map((s, i) => (
                  <button key={i} onClick={() => handleCycleClick(i)}
                    className="rounded-full transition-all duration-300"
                    style={{ width: i === activeStep ? 20 : 6, height: 6, background: i === activeStep ? CYCLE_STEPS[activeStep].color : "rgba(255,255,255,0.18)" }} />
                ))}
              </div>
              <p className="text-center text-white/30 text-[10px] mt-2">
                {cyclePaused ? "Auto-play paused · tap any step" : "Auto-playing · tap any step to focus"}
              </p>
            </div>
          </div>
        </section>

        {/* ── TOKEN STRUCTURE ─────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-6xl mx-auto rounded-3xl p-7 md:p-12 space-y-10 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", boxShadow: `0 0 120px ${RED}0d, 0 8px 56px rgba(0,0,0,0.32)`, backdropFilter: "blur(28px)" }}
          >
            <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-3xl" style={{ background: grad, opacity: 0.55 }} />
            <div className="text-center space-y-4">
              <Pill label="Token Structure" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.6rem] font-bold text-white tracking-tight leading-tight">
                One ecosystem.{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,${PURPLE},${BLUE})` }}>Many projects.</span>
              </h2>
              <p className="text-white/75 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
                Participation flows through MCR into project tokens, then moves seamlessly across the ecosystem via SER — the base layer connecting everything.
              </p>
            </div>

            <TokenFlowDiagram />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { abbr: "SER",  sub: "Main Ecosystem Token",  desc: "Base layer. Move value freely across every project at any time.",                color: RED    },
                { abbr: "PSTs", sub: "Project Tokens",        desc: "Each cause has its own branded token — support what resonates with you.",        color: PURPLE },
                { abbr: "MCR",  sub: "Participation Token",   desc: "Non-financial. Rewards good behaviour and governs the iRWA ecosystem.",          color: BLUE   },
              ].map((card, i) => (
                <motion.div key={card.abbr}
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.45, delay: rm ? 0 : i * 0.1 }}>
                  <motion.div whileHover={{ y: -4, transition: { type: "spring", stiffness: 280, damping: 22 } }}
                    className="relative rounded-2xl overflow-hidden cursor-default p-5 h-full"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                    <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl" style={{ background: `linear-gradient(90deg,${card.color},${card.color}22)` }} />
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-[11px] flex-shrink-0 tracking-wide"
                        style={{ background: `linear-gradient(135deg,${card.color},${card.color}70)` }}>{card.abbr}</div>
                      <p className="text-white/72 text-[10px] uppercase tracking-widest font-semibold leading-tight">{card.sub}</p>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">{card.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Values & MCR link */}
            <div className="text-center pt-2">
              <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold hover:opacity-75 transition-opacity" style={{ color: PURPLE }}>
                Learn more about Values & MCR
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M3 7h8M8 4l3 3-3 3" stroke={PURPLE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </motion.div>
        </section>

        {/* ── TOKEN ORBS ──────────────────────────────────────────────────── */}
        <section className="px-4 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-white/60 text-[10px] uppercase tracking-[0.22em] font-semibold mb-10">
              Tokens powering the ecosystem
            </p>
            <div className="flex gap-8 sm:gap-12 md:gap-16 justify-start md:justify-center overflow-x-auto pb-4 snap-x" style={{ scrollbarWidth: "none" }}>
              {PROJECT_TOKENS.map((t) => <TokenOrb key={t.ticker} t={t} rm={!!rm} />)}
            </div>
          </div>
        </section>

        {/* ── REWARDS ─────────────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="Rewards" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                Participation that{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>gives back.</span>
              </h2>
              <p className="text-white/75 text-sm md:text-base max-w-md mx-auto">
                Give back and get more — discounts, experiences, events, and recognition across every level.
              </p>
            </motion.div>

            {/* Tier progress track */}
            <div className="flex items-center gap-0 max-w-xs mx-auto">
              {REWARD_TIERS.map((tier, i) => (
                <div key={i} className="flex items-center flex-1">
                  <button
                    onClick={() => setActiveTier(i)}
                    className="flex-shrink-0 rounded-xl px-3 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-250"
                    style={{
                      background: i <= activeTier ? tier.color : `${tier.color}18`,
                      color: i <= activeTier ? "white" : tier.color,
                      border: `1px solid ${tier.color}${i <= activeTier ? "" : "50"}`,
                      boxShadow: i === activeTier ? `0 0 14px ${tier.color}60` : "none",
                      transform: i === activeTier ? "scale(1.05)" : "scale(1)",
                    }}
                  >{tier.tier}</button>
                  {i < REWARD_TIERS.length - 1 && (
                    <div className="flex-1 h-px mx-1 transition-all duration-400"
                      style={{ background: i < activeTier ? REWARD_TIERS[i].color : "rgba(255,255,255,0.12)" }} />
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {REWARD_TIERS.map((tier, i) => (
                <motion.div key={tier.tier}
                  initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : i * 0.12 }}
                  onClick={() => setActiveTier(i)}
                >
                  <motion.div
                    animate={{ scale: activeTier === i ? 1.02 : 1, y: activeTier === i ? -4 : 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="relative rounded-2xl p-6 overflow-hidden h-full cursor-pointer"
                    style={{
                      background: activeTier === i ? `${tier.color}0e` : "rgba(255,255,255,0.04)",
                      border: `1px solid ${tier.color}${activeTier === i ? "45" : "25"}`,
                      boxShadow: activeTier === i ? `0 0 32px ${tier.color}22` : "none",
                    }}>
                    <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl"
                      style={{ background: `linear-gradient(90deg,${tier.color},${tier.color}22)`, opacity: activeTier === i ? 1 : 0.5 }} />
                    <div className="flex items-center gap-3 mb-5">
                      <div className="inline-flex rounded-xl px-3 py-1.5 text-xs font-black uppercase tracking-widest"
                        style={{ background: `${tier.color}20`, color: tier.color, border: `1px solid ${tier.color}40` }}>
                        {tier.tier}
                      </div>
                      {activeTier === i && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-1.5 w-1.5 rounded-full" style={{ background: tier.color }} />
                      )}
                    </div>
                    <ul className="space-y-3">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <div className="mt-1 h-4 w-4 rounded-full flex-shrink-0 flex items-center justify-center"
                            style={{ background: `${tier.color}25`, border: `1px solid ${tier.color}50` }}>
                            <div className="h-1.5 w-1.5 rounded-full" style={{ background: tier.color }} />
                          </div>
                          <span className="text-sm leading-relaxed transition-colors duration-200"
                            style={{ color: activeTier === i ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.72)" }}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── IMPACT ──────────────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="Impact" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                Good behaviour, rewarded.{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>Impact, measured.</span>
              </h2>
              <p className="text-white/72 text-sm md:text-base max-w-lg mx-auto">
                Every project establishes a Foundation measured by the Social Earnings Ratio®.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {IMPACT_STATS.map((stat, i) => (
                <motion.div key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: rm ? 0 : 0.4, delay: rm ? 0 : i * 0.1 }}
                  className="relative rounded-2xl p-5 text-center overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                  <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl" style={{ background: stat.color, opacity: 0.6 }} />
                  <CountUp end={stat.end} suffix={stat.suffix} color={stat.color} />
                  <p className="text-white/75 text-[11px] uppercase tracking-widest font-semibold mt-1.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Mechanism cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { n: "01", title: "Foundation",  desc: "Each project sets up a Foundation for social or environmental intervention.",  color: RED    },
                { n: "02", title: "S/E Ratio",   desc: "Foundation impact measured by the Social Earnings Ratio®.",                    color: PURPLE },
                { n: "03", title: "MCR Rewards", desc: "Good individual actions earn MCR tokens in real time — no delay.",             color: BLUE   },
              ].map((card, i) => (
                <motion.div key={card.n}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.45, delay: rm ? 0 : i * 0.1 }}
                  className="relative rounded-2xl p-5 overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}>
                  <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl" style={{ background: `linear-gradient(90deg,${card.color},${card.color}22)` }} />
                  <span className="text-[11px] font-black" style={{ color: card.color }}>{card.n}</span>
                  <h3 className="text-white font-bold text-base mt-1 mb-2">{card.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHO IT'S FOR ─────────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="Who It's For" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight leading-tight">
                Built for everyone{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,${RED},${BLUE})` }}>with a stake in a better world.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WHO_FOR.map((item, i) => (
                <motion.div key={item.role}
                  initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.45, delay: rm ? 0 : i * 0.1 }}
                  className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
                  <motion.div whileHover={{ y: -4, transition: { type: "spring", stiffness: 280, damping: 22 } }}
                    className="relative rounded-2xl p-5 overflow-hidden h-full cursor-default"
                    style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${item.color}22` }}>
                    <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl" style={{ background: `linear-gradient(90deg,${item.color},${item.color}22)` }} />
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: `${item.color}20`, border: `1px solid ${item.color}45` }}>
                      <div className="w-3 h-3 rounded-sm" style={{ background: item.color, opacity: 0.8 }} />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-2 tracking-tight">{item.role}</h3>
                    <p className="text-white/75 text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── DATA & TRANSPARENCY ─────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto relative rounded-3xl p-7 md:p-12 overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", backdropFilter: "blur(24px)", boxShadow: `0 0 80px ${BLUE}08, 0 8px 48px rgba(0,0,0,0.28)` }}
          >
            <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-3xl" style={{ background: grad, opacity: 0.45 }} />
            <div className="text-center space-y-4 mb-10">
              <Pill label="Data & Transparency" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                Your data.{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg,${BLUE},${PURPLE})` }}>Your control.</span>{" "}
                Your benefit.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {DATA_COLS.map((col) => (
                <div key={col.title}>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4" style={{ color: col.color }}>{col.title}</p>
                  <ul className="space-y-3">
                    {col.items.map((item) => (
                      <CheckItem key={item} text={item} color={col.color} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── CALL TO ACTION ──────────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-24 md:pb-32">
          <div className="max-w-5xl mx-auto space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7 }}
              className="text-center space-y-4"
            >
              <Pill label="Join the Ecosystem" />
              <h2 className="text-2xl sm:text-3xl md:text-[2.4rem] font-bold text-white tracking-tight">
                Ready to{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: grad }}>participate?</span>
              </h2>
              <p className="text-white/75 text-sm md:text-base max-w-md mx-auto">
                Have a project that should be part of iRWA? Looking to collaborate? Let's connect.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {CTA_ITEMS.map((item, i) => (
                <motion.div key={item.title}
                  initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: rm ? 0 : 0.5, delay: rm ? 0 : i * 0.12 }}>
                  <motion.a href={item.href}
                    whileHover={{ y: -5, transition: { type: "spring", stiffness: 260, damping: 20 } }}
                    className="relative block rounded-2xl p-6 overflow-hidden h-full group"
                    style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${item.color}28` }}>
                    <div className="absolute top-0 inset-x-0 h-[1.5px] rounded-t-2xl" style={{ background: `linear-gradient(90deg,${item.color},${item.color}22)` }} />
                    <div className="inline-flex rounded-xl px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3"
                      style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}35` }}>
                      {item.sub}
                    </div>
                    <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                    <p className="text-white/72 text-sm leading-relaxed mb-5">{item.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold group-hover:gap-3 transition-all duration-200"
                      style={{ color: item.color }}>
                      {item.cta}
                    </span>
                  </motion.a>
                </motion.div>
              ))}
            </div>

            {/* Secondary get in touch */}
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="text-center pt-4"
            >
              <a href="/#cta"
                className="inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-semibold text-white/80 text-sm tracking-wide hover:text-white hover:bg-white/[0.07] transition-all duration-200"
                style={{ border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.04)" }}>
                Get in Touch →
              </a>
            </motion.div>
          </div>
        </section>

        {/* ── CREDIBILITY STRIP ───────────────────────────────────────────── */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 pb-16 md:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto"
          >
            {/* Label */}
            <p className="text-center text-white/55 text-[10px] uppercase tracking-[0.24em] font-semibold mb-6">
              Backed by research and real-world initiatives
            </p>

            {/* Strip */}
            <div
              className="relative rounded-2xl overflow-hidden px-6 py-5"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                {[
                  { label: "University of Northampton",     sub: "Research Origin"         },
                  { label: "Birmingham City University",    sub: "World's 1st Blockchain Professor" },
                  { label: "FCA Compliant",                 sub: "ICO · 2017"              },
                  { label: "Vatican · 2014",                sub: "\"God Metric\" Speech"   },
                  { label: "9 Countries",                   sub: "Public Procurement"      },
                  { label: "17 Whitepapers",                sub: "16 Sectors · 15 Years"   },
                ].map((item) => (
                  <div key={item.label}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-2.5"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ background: grad }} />
                    <div>
                      <p className="text-white/75 text-xs font-semibold leading-tight">{item.label}</p>
                      <p className="text-white/55 text-[10px] leading-tight mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Future: partner logos placeholder note — hidden from UI */}
            </div>
          </motion.div>
        </section>

        <SiteFooter currentPath="/ecosystem" />
      </div>

      <AnimatePresence>
        {whitepaperOpen && <WhitepaperModal onClose={closeWhitepaper} />}
      </AnimatePresence>
    </div>
  );
}
