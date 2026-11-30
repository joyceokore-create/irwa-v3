"use client";

import { motion, useReducedMotion } from "framer-motion";

const RED    = "#D42B27";
const PURPLE = "#7B4B9E";
const BLUE   = "#4E83B8";

// SVG coordinate space: 600 × 600, center at (300,300)
const CX = 300, CY = 300;

const INNER = [
  { id: "se",  label: "S/E Metric",       sub: "Measurement",   color: RED,    x: 300, y: 170 },
  { id: "mcr", label: "MCR Token",        sub: "Governance",    color: BLUE,   x: 430, y: 300 },
  { id: "ai",  label: "AI Layer",         sub: "Intelligence",  color: PURPLE, x: 300, y: 430 },
  { id: "pv",  label: "Provenance",       sub: "Verification",  color: RED,    x: 170, y: 300 },
];

const OUTER = [
  { id: "gov", label: "Governments",      sub: "Policy",        color: BLUE,   x: 300, y: 90  },
  { id: "cor", label: "Corporates",       sub: "ESG & Brands",  color: RED,    x: 482, y: 195 },
  { id: "mkt", label: "Markets",          sub: "Equities · Ag", color: PURPLE, x: 482, y: 405 },
  { id: "sme", label: "SMEs & Retail",    sub: "Checkouts",     color: BLUE,   x: 300, y: 510 },
  { id: "pub", label: "Public",           sub: "Participants",  color: RED,    x: 118, y: 405 },
  { id: "dao", label: "DAOs & NGOs",      sub: "Distributed",   color: PURPLE, x: 118, y: 195 },
];

// Convert SVG coordinate → CSS percentage string
const px = (v: number) => `${(v / 600) * 100}%`;

export default function EcosphereGraph() {
  const rm = useReducedMotion();

  return (
    <div className="relative w-full mx-auto select-none" style={{ maxWidth: 600, aspectRatio: "1 / 1" }}>

      {/* ── SVG layer: rings, lines, traveling dots ───────────────────────── */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: "visible" }}
        aria-hidden
      >
        {/* ── Decorative concentric rings ───────────────────────────────── */}
        {/* Innermost glow ring */}
        <motion.circle cx={CX} cy={CY} r={72} fill="none" stroke={RED} strokeWidth="1.5"
          initial={false}
          animate={rm ? { r: 72, opacity: 0.4 } : { r: [70, 80, 70], opacity: [0.25, 0.55, 0.25] }}
          transition={rm ? { duration: 0.3 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }} />

        {/* Inner orbit track */}
        <motion.circle cx={CX} cy={CY} r={130} fill="none" stroke={PURPLE} strokeWidth="1"
          strokeDasharray="4 5" style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={rm ? {} : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />

        {/* Outer orbit track */}
        <motion.circle cx={CX} cy={CY} r={210} fill="none" stroke={BLUE} strokeWidth="0.8"
          strokeDasharray="8 6" style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={rm ? {} : { rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }} />

        {/* ── Connection lines: center → inner nodes ───────────────────── */}
        {INNER.map((n, i) => (
          <motion.line key={n.id + "-l"} x1={CX} y1={CY} x2={n.x} y2={n.y}
            stroke={n.color} strokeWidth="1.2" strokeDasharray="4 3"
            animate={rm ? { strokeOpacity: 0.2 } : { strokeOpacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }} />
        ))}

        {/* ── Connection lines: center → outer nodes ───────────────────── */}
        {OUTER.map((n, i) => (
          <motion.line key={n.id + "-l"} x1={CX} y1={CY} x2={n.x} y2={n.y}
            stroke={n.color} strokeWidth="0.7" strokeDasharray="6 5"
            animate={rm ? { strokeOpacity: 0.1 } : { strokeOpacity: [0.06, 0.16, 0.06] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }} />
        ))}

        {/* ── Inner node glow rings (SVG underneath HTML pills) ─────────── */}
        {INNER.map((n, i) => (
          <motion.circle key={n.id + "-g"} cx={n.x} cy={n.y} r={18} fill="none" stroke={n.color}
            initial={false}
            animate={rm ? { r: 18, opacity: 0.18 } : { r: [16, 26, 16], opacity: [0.2, 0, 0.2] }}
            transition={rm ? { duration: 0.3 } : { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.45 }} />
        ))}

        {/* ── Outer node glow rings ─────────────────────────────────────── */}
        {OUTER.map((n, i) => (
          <motion.circle key={n.id + "-g"} cx={n.x} cy={n.y} r={20} fill="none" stroke={n.color}
            initial={false}
            animate={rm ? { r: 20, opacity: 0.15 } : { r: [18, 30, 18], opacity: [0.15, 0, 0.15] }}
            transition={rm ? { duration: 0.3 } : { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }} />
        ))}

        {/* ── Traveling dots along inner lines ─────────────────────────── */}
        {!rm && INNER.map((n, i) => (
          <motion.circle key={n.id + "-dot"} cx={CX} cy={CY} r={2.5} fill={n.color}
            animate={{
              x: [0, n.x - CX, 0],
              y: [0, n.y - CY, 0],
              opacity: [0, 0.9, 0],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.55 + 0.3 }} />
        ))}

        {/* ── Traveling dots along outer lines ─────────────────────────── */}
        {!rm && OUTER.map((n, i) => (
          <motion.circle key={n.id + "-dot"} cx={CX} cy={CY} r={1.8} fill={n.color}
            animate={{
              x: [0, n.x - CX, 0],
              y: [0, n.y - CY, 0],
              opacity: [0, 0.7, 0],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 + 0.6 }} />
        ))}

        {/* ── Center radial fill ────────────────────────────────────────── */}
        <defs>
          <radialGradient id="cg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={RED} stopOpacity="0.20" />
            <stop offset="100%" stopColor={RED} stopOpacity="0.00" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={66} fill="url(#cg)" />
      </svg>

      {/* ── HTML node layer ───────────────────────────────────────────────── */}

      {/* Center hub */}
      <motion.div
        style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 10 }}
        animate={rm ? {} : { scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div style={{
          width: 88, height: 88, borderRadius: "50%",
          background: "rgba(4,8,18,0.90)",
          border: `2px solid ${RED}`,
          boxShadow: `0 0 36px ${RED}60, 0 0 12px ${RED}40 inset`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          textAlign: "center",
        }}>
          <span style={{ fontSize: 15, fontWeight: 900, color: "#fff", letterSpacing: "0.02em" }}>iRWA</span>
          <span style={{ fontSize: 8, color: RED, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 2 }}>Hub</span>
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>F + NF Value</span>
        </div>
      </motion.div>

      {/* Inner ring nodes */}
      {INNER.map((n, i) => (
        <motion.div
          key={n.id}
          style={{ position: "absolute", left: px(n.x), top: px(n.y), transform: "translate(-50%,-50%)", zIndex: 8 }}
          animate={rm ? {} : { scale: [1, 1.06, 1] }}
          transition={{ duration: 2.2 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        >
          <div style={{
            padding: "5px 11px",
            borderRadius: 18,
            background: "rgba(4,8,18,0.88)",
            border: `1px solid ${n.color}55`,
            backdropFilter: "blur(8px)",
            boxShadow: `0 0 18px ${n.color}35`,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}>
            <p style={{ fontSize: 9.5, fontWeight: 800, color: n.color, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {n.label}
            </p>
            <p style={{ fontSize: 7.5, color: "rgba(255,255,255,0.38)", marginTop: 1 }}>{n.sub}</p>
          </div>
        </motion.div>
      ))}

      {/* Outer ring nodes */}
      {OUTER.map((n, i) => (
        <motion.div
          key={n.id}
          style={{ position: "absolute", left: px(n.x), top: px(n.y), transform: "translate(-50%,-50%)", zIndex: 8 }}
          animate={rm ? {} : { scale: [1, 1.05, 1] }}
          transition={{ duration: 2.8 + i * 0.25, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
        >
          <div style={{
            padding: "6px 12px",
            borderRadius: 20,
            background: "rgba(4,8,18,0.88)",
            border: `1px solid ${n.color}45`,
            backdropFilter: "blur(8px)",
            boxShadow: `0 0 14px ${n.color}28`,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: n.color, letterSpacing: "0.05em" }}>{n.label}</p>
            <p style={{ fontSize: 7.5, color: "rgba(255,255,255,0.32)", marginTop: 1 }}>{n.sub}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
