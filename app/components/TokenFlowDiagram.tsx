"use client";

import { motion, useReducedMotion } from "framer-motion";

const RED    = "#D42B27";
const PURPLE = "#7B4B9E";
const BLUE   = "#4E83B8";

const PROJECTS = [
  { name: "EV Minerals",   color: RED    },
  { name: "Zut Island",    color: PURPLE },
  { name: "Bean You",      color: BLUE   },
  { name: "Salvador Dalí", color: RED    },
  { name: "+ more",        color: PURPLE },
];

const PARTICIPATION = ["Sustainable Choices","Contribution","Direct Participation","Community Engagement"];
const USE_OF_TOKENS = ["Discounts","Experiences","Events","Ecosystem Access"];

// ── Geometry (wider canvas for clean spacing) ─────────────────────────────────
// W=1100 gives 42px gap each side between panels and PST box
const W = 1100, H = 600;

//  MCR top-center, SER bottom-center
const MCR = { cx: 550, cy: 76, r: 48 };
const SER = { cx: 550, cy: 502, r: 48 };

// PSTs box — left=226, right=874, top=174, bottom=326, centerX=550, centerY=250
const PST = { x: 226, y: 174, w: 648, h: 152 };
const PROJ_CY  = PST.y + PST.h / 2;  // 250
const PROJ_R   = 26;
// 5 circles with 108px spacing: ≈ [334, 442, 550, 658, 766]
const PROJ_CXS = PROJECTS.map((_, i) =>
  Math.round(PST.x + (PST.w / (PROJECTS.length + 1)) * (i + 1))
);

// Side panels — 42px gap on each side to PST box
const LEFT  = { x: 6,   y: 194, w: 178, h: 155 }; // right=184, centerY=271
const RIGHT = { x: 916, y: 194, w: 178, h: 155 }; // left=916,  centerY=271

// ── Paths ─────────────────────────────────────────────────────────────────────
// 1. Participation upper-right → MCR left edge (diagonal)
const PATH_EARN    = "M 184,218 C 295,136 410,76 502,76";
// 2. MCR bottom → PST top (vertical)
const PATH_ALLOC   = "M 550,124 L 550,174";
// 3. Participation lower-right → PST left at proj level (short sweep)
const PATH_RECEIVE = "M 184,302 C 208,294 220,268 226,250";
// 4. PST right → Use-of-Tokens panel left (short sweep)
const PATH_UNLOCK  = "M 874,250 C 888,258 906,267 916,275";
// 5a. PST bottom-left → SER left side (left arm of U)
const PATH_U_L     = "M 295,326 C 295,504 428,514 502,502";
// 5b. SER right side → PST bottom-right (right arm of U)
const PATH_U_R     = "M 598,502 C 672,514 805,504 805,326";

// ── Label positions — verified clear of every box ─────────────────────────────
// All zones checked against: MCR circle, PST box, LEFT panel, RIGHT panel, SER circle
//
//  "Earn Microshares (MCR)"              → sits ON the diagonal path near MCR,
//    x=390 is clear of MCR glow (MCR left edge=502), above PST top (174), above LEFT panel (194)
//
//  "Allocate MCR to a Project"           → in the 50px gap between MCR bottom (124)
//    and PST top (174), right of ALLOC line (x=550), start-anchor so it stays right
//
//  "Receive Project Tokens"              → above PST box top (174), between PATH_EARN (at
//    x≈284 for y=162) and PATH_ALLOC (x=550), fully in open air
//
//  "Tokens Unlock Rewards"               → right of PST box (x>874), above PST top (174),
//    left of RIGHT panel glow; start-anchor keeps it toward right
//
//  "Move value between Projects via SER" → centered below SER bottom (y=550), canvas bottom

// ── Helpers ───────────────────────────────────────────────────────────────────
function ProjLabel({ name, cx, cy }: { name: string; cx: number; cy: number }) {
  const parts = name.split(" ");
  if (parts.length === 1) return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle"
      fontSize={9} fontWeight="600" fill="rgba(255,255,255,0.85)"
      fontFamily="system-ui,sans-serif">{name}</text>
  );
  const mid = Math.ceil(parts.length / 2);
  return (
    <text textAnchor="middle" fontFamily="system-ui,sans-serif">
      <tspan x={cx} y={cy - 7} fontSize={9} fontWeight="600" fill="rgba(255,255,255,0.85)">
        {parts.slice(0, mid).join(" ")}
      </tspan>
      <tspan x={cx} y={cy + 7} fontSize={9} fontWeight="600" fill="rgba(255,255,255,0.85)">
        {parts.slice(mid).join(" ")}
      </tspan>
    </text>
  );
}

// Floating pill label — dark bg so it reads over any path line it crosses
function ArrowLabel({ x, y, text, color, anchor = "middle" }: {
  x: number; y: number; text: string; color: string; anchor?: "start" | "middle" | "end";
}) {
  const w = text.length * 6.2 + 18;
  const dx = anchor === "middle" ? -w / 2 : anchor === "end" ? -w : 0;
  return (
    <g>
      <rect x={x + dx} y={y - 11} width={w} height={19} rx={6}
        fill="rgba(3,7,18,0.82)" stroke={`${color}38`} strokeWidth={1} />
      <text x={x} y={y + 2} textAnchor={anchor}
        fontSize={8.5} fill={`${color}F0`} fontFamily="system-ui,sans-serif"
        fontWeight="700" letterSpacing="0.3">
        {text}
      </text>
    </g>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function TokenFlowDiagram() {
  const rm = useReducedMotion();

  return (
    <div className="w-full space-y-4">

      {/* ── Desktop SVG ──────────────────────────────────────────────────────── */}
      <motion.div
        className="hidden md:block w-full overflow-x-auto rounded-2xl"
        style={{ background: "rgba(255,255,255,0.018)", border: "1px solid rgba(255,255,255,0.07)" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: rm ? 0 : 0.75 }}
      >
        <div style={{ minWidth: 700 }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full"
            aria-label="iRWA Token Flow Diagram" style={{ maxHeight: 600 }}>

            <defs>
              {/* Glow filters */}
              <filter id="tfd-glow-b" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="tfd-glow-r" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
              <filter id="tfd-glow-p" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>

              {/* Arrowheads */}
              <marker id="arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L0,7 L7,4 z" fill={BLUE} fillOpacity="0.9" />
              </marker>
              <marker id="arr-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L0,7 L7,4 z" fill={RED} fillOpacity="0.9" />
              </marker>
              <marker id="arr-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L0,7 L7,4 z" fill={PURPLE} fillOpacity="0.9" />
              </marker>

              {/* PST rainbow top bar */}
              <linearGradient id="tfd-pst-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor={RED} />
                <stop offset="50%"  stopColor={PURPLE} />
                <stop offset="100%" stopColor={BLUE} />
              </linearGradient>

              {/* Named paths for animateMotion */}
              <path id="tfd-earn"    d={PATH_EARN} />
              <path id="tfd-alloc"   d={PATH_ALLOC} />
              <path id="tfd-receive" d={PATH_RECEIVE} />
              <path id="tfd-unlock"  d={PATH_UNLOCK} />
              <path id="tfd-u-l"     d={PATH_U_L} />
              <path id="tfd-u-r"     d={PATH_U_R} />
              {/* Internal token flow across PST box (left → right at proj level) */}
              <path id="tfd-inner"   d={`M ${PST.x},${PROJ_CY} L ${PST.x + PST.w},${PROJ_CY}`} />
            </defs>

            {/* ── Arrow paths ───────────────────────────────────────────────── */}

            {/* 1. Earn MCR: Participation → MCR (blue diagonal) */}
            <path d={PATH_EARN}
              stroke={`${BLUE}60`} strokeWidth={1.8} fill="none"
              strokeDasharray="8 5" markerEnd="url(#arr-b)" />

            {/* 2. Allocate: MCR → PST (blue vertical) */}
            <path d={PATH_ALLOC}
              stroke={`${BLUE}75`} strokeWidth={2.2} fill="none"
              markerEnd="url(#arr-b)" />

            {/* 3. Receive: Participation → PST left (blue short) */}
            <path d={PATH_RECEIVE}
              stroke={`${BLUE}50`} strokeWidth={1.8} fill="none"
              strokeDasharray="5 4" markerEnd="url(#arr-b)" />

            {/* 4. Unlock: PST → Use of Tokens (red short) */}
            <path d={PATH_UNLOCK}
              stroke={`${RED}60`} strokeWidth={1.8} fill="none"
              strokeDasharray="8 5" markerEnd="url(#arr-r)" />

            {/* 5a. U-left: PST bottom-left → SER (purple) */}
            <path d={PATH_U_L}
              stroke={`${PURPLE}58`} strokeWidth={1.8} fill="none"
              strokeDasharray="6 5" markerEnd="url(#arr-p)" />

            {/* 5b. U-right: SER → PST bottom-right (purple) */}
            <path d={PATH_U_R}
              stroke={`${PURPLE}58`} strokeWidth={1.8} fill="none"
              strokeDasharray="6 5" markerEnd="url(#arr-p)" />

            {/* ── PSTs box ──────────────────────────────────────────────────── */}
            <rect x={PST.x} y={PST.y} width={PST.w} height={PST.h} rx={18}
              fill={`${PURPLE}0A`} stroke={`${PURPLE}35`} strokeWidth={1.5} />
            {/* Rainbow top accent */}
            <rect x={PST.x} y={PST.y} width={PST.w} height={2.5} rx={1}
              fill="url(#tfd-pst-grad)" />
            <text x={PST.x + 18} y={PST.y + 24} fontSize={10} fontWeight="700"
              fill={`${PURPLE}99`} fontFamily="system-ui,sans-serif" letterSpacing="2">
              PSTs
            </text>

            {/* ── Project circles inside PST ─────────────────────────────────── */}
            {PROJECTS.map((proj, i) => {
              const cx = PROJ_CXS[i];
              return (
                <g key={i}>
                  {/* Pulsing halo — same rhythm as MCR/SER nodes */}
                  <circle cx={cx} cy={PROJ_CY} r={PROJ_R + 13} fill={proj.color} fillOpacity={0.07}>
                    {!rm && (
                      <animate attributeName="fill-opacity"
                        values="0.07;0.18;0.07"
                        dur={`${2.4 + i * 0.35}s`} repeatCount="indefinite" />
                    )}
                  </circle>
                  <circle cx={cx} cy={PROJ_CY} r={PROJ_R}
                    fill={`${proj.color}18`} stroke={`${proj.color}65`} strokeWidth={1.5} />
                  <ProjLabel name={proj.name} cx={cx} cy={PROJ_CY} />
                </g>
              );
            })}

            {/* ── MCR node ─────────────────────────────────────────────────── */}
            <g>
              {!rm && (
                <circle cx={MCR.cx} cy={MCR.cy} r={MCR.r + 18} fill={BLUE} fillOpacity={0.07}>
                  <animate attributeName="r"
                    values={`${MCR.r + 15};${MCR.r + 28};${MCR.r + 15}`}
                    dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="fill-opacity"
                    values="0.07;0.02;0.07" dur="3.2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={MCR.cx} cy={MCR.cy} r={MCR.r}
                fill={`${BLUE}22`} stroke={BLUE} strokeWidth={2.5} />
              <text x={MCR.cx} y={MCR.cy - 10} textAnchor="middle" dominantBaseline="middle"
                fontSize={15} fontWeight="800" fill="white" fontFamily="system-ui,sans-serif">
                MCR
              </text>
              <text x={MCR.cx} y={MCR.cy + 11} textAnchor="middle" dominantBaseline="middle"
                fontSize={9} fill={`${BLUE}C0`} fontFamily="system-ui,sans-serif">
                Non-Financial Value
              </text>
            </g>

            {/* ── SER node ─────────────────────────────────────────────────── */}
            <g>
              {!rm && (
                <circle cx={SER.cx} cy={SER.cy} r={SER.r + 18} fill={RED} fillOpacity={0.07}>
                  <animate attributeName="r"
                    values={`${SER.r + 15};${SER.r + 28};${SER.r + 15}`}
                    dur="3.8s" repeatCount="indefinite" />
                  <animate attributeName="fill-opacity"
                    values="0.07;0.02;0.07" dur="3.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={SER.cx} cy={SER.cy} r={SER.r}
                fill={`${RED}22`} stroke={RED} strokeWidth={2.5} />
              <text x={SER.cx} y={SER.cy - 10} textAnchor="middle" dominantBaseline="middle"
                fontSize={15} fontWeight="800" fill="white" fontFamily="system-ui,sans-serif">
                SER
              </text>
              <text x={SER.cx} y={SER.cy + 11} textAnchor="middle" dominantBaseline="middle"
                fontSize={9} fill={`${RED}C0`} fontFamily="system-ui,sans-serif">
                Main Ecosystem Token
              </text>
            </g>

            {/* ── Participation panel (LEFT) ────────────────────────────────── */}
            <g>
              <rect x={LEFT.x} y={LEFT.y} width={LEFT.w} height={LEFT.h} rx={14}
                fill={`${BLUE}0D`} stroke={`${BLUE}30`} strokeWidth={1} />
              <text x={LEFT.x + LEFT.w / 2} y={LEFT.y + 19} textAnchor="middle"
                fontSize={8.5} fontWeight="700" fill={`${BLUE}C0`}
                fontFamily="system-ui,sans-serif" letterSpacing="1.5">
                PARTICIPATION
              </text>
              {PARTICIPATION.map((item, i) => (
                <g key={i}>
                  <circle cx={LEFT.x + 14} cy={LEFT.y + 42 + i * 34} r={2.5}
                    fill={BLUE} fillOpacity={0.6} />
                  <text x={LEFT.x + 25} y={LEFT.y + 42 + i * 34}
                    dominantBaseline="middle" fontSize={9}
                    fill="rgba(255,255,255,0.82)" fontFamily="system-ui,sans-serif">
                    {item}
                  </text>
                </g>
              ))}
            </g>

            {/* ── Use of Tokens panel (RIGHT) ───────────────────────────────── */}
            <g>
              <rect x={RIGHT.x} y={RIGHT.y} width={RIGHT.w} height={RIGHT.h} rx={14}
                fill={`${RED}0D`} stroke={`${RED}30`} strokeWidth={1} />
              <text x={RIGHT.x + RIGHT.w / 2} y={RIGHT.y + 19} textAnchor="middle"
                fontSize={8.5} fontWeight="700" fill={`${RED}C0`}
                fontFamily="system-ui,sans-serif" letterSpacing="1.5">
                USE OF TOKENS
              </text>
              {USE_OF_TOKENS.map((item, i) => (
                <g key={i}>
                  <circle cx={RIGHT.x + 14} cy={RIGHT.y + 42 + i * 34} r={2.5}
                    fill={RED} fillOpacity={0.6} />
                  <text x={RIGHT.x + 25} y={RIGHT.y + 42 + i * 34}
                    dominantBaseline="middle" fontSize={9}
                    fill="rgba(255,255,255,0.82)" fontFamily="system-ui,sans-serif">
                    {item}
                  </text>
                </g>
              ))}
            </g>

            {/* ── Arrow labels (each in a verified clear zone) ─────────────────
                Zone map:
                  [390,90]  = on PATH_EARN near MCR, left of MCR circle, above PST top
                  [556,150] = in MCR→PST gap (y 124–174), right of ALLOC line
                  [400,162] = above PST top, between PATH_EARN (x≈284@y=162) and ALLOC (x=550)
                  [892,246] = right of PST box (x>874), above PST proj level, start-anchored
                  [550,568] = below SER bottom (y=550), centered
            ─────────────────────────────────────────────────────────────────── */}
            <ArrowLabel x={390}  y={90}  text="Earn Microshares (MCR)"              color={BLUE}   />
            <ArrowLabel x={556}  y={150} text="Allocate MCR to a Project"           color={BLUE}   anchor="start" />
            <ArrowLabel x={188}  y={292} text="Receive Project Tokens"              color={BLUE}   anchor="start" />
            <ArrowLabel x={1005} y={186} text="Tokens Unlock Rewards"               color={RED}    />
            <ArrowLabel x={550}  y={568} text="Move value between Projects via SER" color={PURPLE} />

            {/* ── Animated particles ────────────────────────────────────────── */}
            {!rm && (
              <>
                {/* 1. Earn: Participation → MCR */}
                {[0, 1].map(j => (
                  <circle key={`earn-${j}`} r={4.5} fill={BLUE} filter="url(#tfd-glow-b)">
                    <animateMotion dur="2.6s" begin={`${j * 1.3}s`} repeatCount="indefinite">
                      <mpath href="#tfd-earn" />
                    </animateMotion>
                  </circle>
                ))}

                {/* 2. Allocate: MCR → PST */}
                <circle r={4.5} fill={BLUE} filter="url(#tfd-glow-b)">
                  <animateMotion dur="1.1s" begin="0.3s" repeatCount="indefinite">
                    <mpath href="#tfd-alloc" />
                  </animateMotion>
                </circle>

                {/* 3. Receive: Participation → PST */}
                <circle r={4} fill={BLUE} fillOpacity={0.85} filter="url(#tfd-glow-b)">
                  <animateMotion dur="1.5s" begin="1.0s" repeatCount="indefinite">
                    <mpath href="#tfd-receive" />
                  </animateMotion>
                </circle>

                {/* 4. Unlock: PST → Use of Tokens */}
                {[0, 1].map(j => (
                  <circle key={`unlock-${j}`} r={4.5} fill={RED} filter="url(#tfd-glow-r)">
                    <animateMotion dur="2.2s" begin={`${j * 1.1}s`} repeatCount="indefinite">
                      <mpath href="#tfd-unlock" />
                    </animateMotion>
                  </circle>
                ))}

                {/* 5a. U-left: PST → SER (3 particles for visible flow) */}
                {[0, 1, 2].map(j => (
                  <circle key={`ul-${j}`} r={5} fill={PURPLE} filter="url(#tfd-glow-p)">
                    <animateMotion dur="2.6s" begin={`${j * 0.87}s`} repeatCount="indefinite">
                      <mpath href="#tfd-u-l" />
                    </animateMotion>
                  </circle>
                ))}

                {/* 5b. U-right: SER → PST (3 particles, offset so they feel continuous) */}
                {[0, 1, 2].map(j => (
                  <circle key={`ur-${j}`} r={5} fill={PURPLE} filter="url(#tfd-glow-p)">
                    <animateMotion dur="2.6s" begin={`${j * 0.87 + 0.43}s`} repeatCount="indefinite">
                      <mpath href="#tfd-u-r" />
                    </animateMotion>
                  </circle>
                ))}

                {/* Internal PST flow — tokens moving across the project row */}
                {[0, 1, 2].map(j => (
                  <circle key={`inner-${j}`} r={3.5} fill={PURPLE} fillOpacity={0.65} filter="url(#tfd-glow-p)">
                    <animateMotion dur="4.2s" begin={`${j * 1.4}s`} repeatCount="indefinite">
                      <mpath href="#tfd-inner" />
                    </animateMotion>
                  </circle>
                ))}
              </>
            )}
          </svg>
        </div>
      </motion.div>

      {/* ── Mobile layout ──────────────────────────────────────────────────────── */}
      <div className="md:hidden space-y-3">

        {/* MCR */}
        <div className="flex justify-center">
          <div className="rounded-full border-2 px-6 py-3 text-center"
            style={{ borderColor: BLUE, background: `${BLUE}1E` }}>
            <div className="font-bold text-base text-white">MCR</div>
            <div className="text-[11px]" style={{ color: `${BLUE}EE` }}>Non-Financial Value</div>
          </div>
        </div>

        {/* MCR → PSTs */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-px h-5" style={{ background: `${BLUE}55` }} />
          <span className="text-[10px] font-semibold px-3 py-1 rounded-full"
            style={{ color: `${BLUE}DD`, background: `${BLUE}14`, border: `1px solid ${BLUE}28` }}>
            Allocate MCR to a Project ↓
          </span>
          <div className="w-px h-4" style={{ background: `${BLUE}38` }} />
        </div>

        {/* PSTs */}
        <div className="rounded-xl border p-3 space-y-2.5"
          style={{ borderColor: `${PURPLE}30`, background: `${PURPLE}08` }}>
          <span className="text-[9px] font-bold uppercase tracking-widest"
            style={{ color: `${PURPLE}99` }}>PSTs — Project Tokens</span>
          <div className="flex gap-2 overflow-x-auto pb-1 snap-x">
            {PROJECTS.map((proj, i) => (
              <div key={i}
                className="flex-shrink-0 snap-start rounded-full border px-3.5 py-1.5 text-[11px] font-semibold"
                style={{
                  borderColor: `${proj.color}70`,
                  background:  `${proj.color}1E`,
                  color: "rgba(255,255,255,0.92)",
                }}>
                {proj.name}
              </div>
            ))}
          </div>
        </div>

        {/* Side panels */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border p-3"
            style={{ borderColor: `${BLUE}28`, background: `${BLUE}0A` }}>
            <p className="text-[9px] font-bold uppercase tracking-widest mb-2"
              style={{ color: `${BLUE}BB` }}>Participation</p>
            {PARTICIPATION.map((item, i) => (
              <p key={i} className="text-[11px] leading-tight mb-1"
                style={{ color: "rgba(255,255,255,0.75)" }}>· {item}</p>
            ))}
            <p className="text-[9px] mt-2 pt-1.5 border-t"
              style={{ borderColor: `${BLUE}20`, color: `${BLUE}CC` }}>
              ↑ Earn MCR &nbsp;·&nbsp; → Receive Tokens
            </p>
          </div>
          <div className="rounded-xl border p-3"
            style={{ borderColor: `${RED}28`, background: `${RED}0A` }}>
            <p className="text-[9px] font-bold uppercase tracking-widest mb-2"
              style={{ color: `${RED}BB` }}>Use of Tokens</p>
            {USE_OF_TOKENS.map((item, i) => (
              <p key={i} className="text-[11px] leading-tight mb-1"
                style={{ color: "rgba(255,255,255,0.75)" }}>· {item}</p>
            ))}
            <p className="text-[9px] mt-2 pt-1.5 border-t"
              style={{ borderColor: `${RED}20`, color: `${RED}CC` }}>
              ← Tokens Unlock Rewards
            </p>
          </div>
        </div>

        {/* SER — U-shape shown as a small SVG bridge */}
        <div className="rounded-xl border p-3"
          style={{ borderColor: `${PURPLE}28`, background: `${PURPLE}08` }}>
          <p className="text-[9px] font-bold uppercase tracking-widest text-center mb-2"
            style={{ color: `${PURPLE}88` }}>Move value between Projects via SER</p>

          {/* Mini bridge diagram */}
          <svg viewBox="0 0 260 72" className="w-full" aria-hidden="true">
            {/* Left PSTs node */}
            <rect x={2} y={20} width={62} height={32} rx={8}
              fill={`${PURPLE}18`} stroke={`${PURPLE}50`} strokeWidth={1} />
            <text x={33} y={38} textAnchor="middle" dominantBaseline="middle"
              fontSize={9} fontWeight="700" fill={`${PURPLE}DD`} fontFamily="system-ui,sans-serif">PSTs</text>

            {/* Arrow left → SER */}
            <path d="M 64,36 C 80,36 84,60 100,60"
              stroke={`${PURPLE}70`} strokeWidth={1.5} fill="none"
              strokeDasharray="4 3" markerEnd="url(#m-arr-p)" />

            {/* SER center node */}
            <circle cx={130} cy={60} r={12}
              fill={`${RED}22`} stroke={RED} strokeWidth={1.5} />
            <text x={130} y={60} textAnchor="middle" dominantBaseline="middle"
              fontSize={8} fontWeight="800" fill="white" fontFamily="system-ui,sans-serif">SER</text>

            {/* Arrow SER → right */}
            <path d="M 160,60 C 176,60 180,36 196,36"
              stroke={`${PURPLE}70`} strokeWidth={1.5} fill="none"
              strokeDasharray="4 3" markerEnd="url(#m-arr-p)" />

            {/* Right PSTs node */}
            <rect x={196} y={20} width={62} height={32} rx={8}
              fill={`${PURPLE}18`} stroke={`${PURPLE}50`} strokeWidth={1} />
            <text x={227} y={38} textAnchor="middle" dominantBaseline="middle"
              fontSize={9} fontWeight="700" fill={`${PURPLE}DD`} fontFamily="system-ui,sans-serif">PSTs</text>

            {/* Arrowhead def */}
            <defs>
              <marker id="m-arr-p" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto">
                <path d="M0,0.5 L0,5.5 L6,3 z" fill={PURPLE} fillOpacity="0.8" />
              </marker>
            </defs>

            {/* Animated dots */}
            <circle r={3} fill={PURPLE} opacity="0.75">
              <animateMotion dur="1.8s" begin="0s" repeatCount="indefinite">
                <mpath href="#m-left-path" />
              </animateMotion>
            </circle>
            <circle r={3} fill={PURPLE} opacity="0.75">
              <animateMotion dur="1.8s" begin="0.9s" repeatCount="indefinite">
                <mpath href="#m-right-path" />
              </animateMotion>
            </circle>
            <defs>
              <path id="m-left-path"  d="M 64,36 C 80,36 84,60 100,60" />
              <path id="m-right-path" d="M 160,60 C 176,60 180,36 196,36" />
            </defs>
          </svg>
        </div>
      </div>

      {/* Caption */}
      <p className="text-white/45 text-[11px] text-center italic">
        MCR earned through participation · allocated to projects via PSTs · SER moves value seamlessly across the ecosystem
      </p>
    </div>
  );
}
