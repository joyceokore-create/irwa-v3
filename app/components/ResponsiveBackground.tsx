"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";

import Hero3DCarousel from "./Hero3DCarousel";
import EcosphereGraph from "./EcosphereGraph";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

// ─── COLLABORATORS DATA ────────────────────────────────────────────────────

interface Collaborator {
  name: string;
  role: string;
  linkedin: string | null;
  img: string | null;
  imgPosition?: string;
}

const DRIVERS: Collaborator[] = [
  { name: "Dinh Ho", role: "AI", linkedin: "https://www.linkedin.com/in/dinh-ho/", img: "/assets/Dinh.jpeg" },
  { name: "Harsimran Singh", role: "Social Media", linkedin: "https://www.linkedin.com/in/harsimran-singh-6466aa165/", img: "/assets/Harsimran.jpeg" },
  { name: "Joyce Okore", role: "Web", linkedin: "https://www.linkedin.com/in/joyce-okore-747551296/", img: "/assets/Joyce.jpeg" },
  { name: "Lorena Ramirez", role: "Legals", linkedin: "https://www.linkedin.com/in/hello-lorena-ramirez/", img: "/assets/lorena.jpeg" },
  { name: "Maryam Taghiyeva", role: "Tokenisation", linkedin: "https://www.linkedin.com/in/maryam-taghiyeva-prince2-3a3a6b89/", img: "/assets/Maryam.jpeg" },
  { name: "Karishma Tuladhar", role: "Coms", linkedin: "https://www.linkedin.com/in/karishma-tuladhar/", img: "/assets/Karishma T..jpeg" },
  { name: "Klaudia Nowacka", role: "Product", linkedin: "https://www.linkedin.com/in/klaudia-nowacka-design/", img: "/assets/Klaudia.jpeg" },
  { name: "Olayimika Oyebanji", role: "PR", linkedin: "https://www.linkedin.com/in/olayimika-oyebanji-68385b1a9", img: "/assets/Olayimika.jpeg" },
  { name: "Sajin Abdu", role: "Payments", linkedin: "https://www.linkedin.com/in/sajin-abdu/", img: "/assets/Sajin.jpeg" },
  { name: "Tarisai Mukunga", role: "Interoperability", linkedin: "https://www.linkedin.com/in/tarisai-merenciana-mukunga", img: "/assets/Tarisai.jpeg" },
];

const COLLAB_PROJECTS: Collaborator[] = [
  { name: "Alawi Swabury", role: "EV Minerals", linkedin: "https://www.linkedin.com/in/alawi-swabury-48582b26b/", img: "/assets/Alawi.jpeg" },
  { name: "Billy Mwangi", role: "Bean You", linkedin: "https://www.linkedin.com/in/billy-mwangi-a00b671b8/", img: "/assets/Billy.jpeg" },
  { name: "Ivan Mazi-Markov", role: "Zut Island", linkedin: "https://www.linkedin.com/in/ivan-mazi-markov-97319418b/", img: "/assets/Ivan-Mazi.jpeg" },
  { name: "Tomeu Lamo", role: "Salvador Dal\u00ed", linkedin: "http://www.tomeulamo.com", img: "/assets/Tomeu.jpeg" },
  { name: "Jhon Valencia", role: "Gold Mining", linkedin: "https://www.linkedin.com/in/jhon-jairo-valencia-rincon-973b9238/", img: "/assets/jhon.jpeg", imgPosition: "center" },
  { name: "Birame Boye", role: "Maamndeyy", linkedin: "https://www.linkedin.com/in/birame-boye-6079269a/", img: "/assets/Biraam.jpeg" },
  { name: "Daniel Addo-Brown", role: "Afrocom", linkedin: "https://www.linkedin.com/in/danieladdobrown/", img: "/assets/Daniel.jpeg" },
  { name: "Nicolas Tatarchenko", role: "Octagram", linkedin: "https://www.linkedin.com/in/nicolastatarchenko/", img: "/assets/Nicolas.jpeg" },
  { name: "David Peters", role: "Powerwood", linkedin: "https://www.linkedin.com/in/david-peters-7194ba15/", img: "/assets/David Peters.jpeg" },
];

const INTERNS: Collaborator[] = [
  { name: "Kristy Xiao",      role: "EV",  linkedin: "https://www.linkedin.com/in/kristy-xiao-150a1a330",       img: "/assets/Kristy.jpeg" },
  { name: "Emmanuella Sunu",  role: "EV",  linkedin: "https://www.linkedin.com/in/emmanuella-sunu-220396219",    img: "/assets/emmanuel.jpeg" },
  { name: "Ishmael Gawuga",   role: "EV",  linkedin: "https://www.linkedin.com/in/ishmael-gawuga-a638b0170/",    img: "/assets/ishmael.jpeg" },
  { name: "Yutong Chen",      role: "Zut", linkedin: "https://www.linkedin.com/in/yutong-chen-6156a7389",        img: "/assets/yutong.jpeg" },
  { name: "Yixin Shen",       role: "Zut", linkedin: "https://www.linkedin.com/in/yixin-shen-152b77373",         img: "/assets/yixin.jpeg" },
  { name: "Zehan Guo",        role: "iRWA", linkedin: "https://www.linkedin.com/in/zehan-guo-leeds/",            img: "/assets/Zehan.jpeg" },
];

const THOUGHT_LEADERS: Collaborator[] = [
  { name: "Barbara Taeed", role: "Corporate", linkedin: "https://www.linkedin.com/in/barbara-t-a3671a16/", img: "/assets/Barbara-T.jpeg" },
  { name: "G. John Okoro", role: "Operations", linkedin: "https://www.linkedin.com/in/gjohnokoro/", img: "/assets/John.jpg" },
  { name: "Jonathan Hineline", role: "Web3", linkedin: "https://raging.eth.limo", img: "/assets/Jonathan.jpeg" },
  { name: "Olinga Taeed", role: "Founder", linkedin: "https://www.linkedin.com/in/olingataeed/", img: "/assets/OLINGA.png" },

  { name: "Terry Tudor", role: "ESG", linkedin: "https://www.linkedin.com/in/terry-tudor-05ba993/", img: "/assets/Terry2.jpeg" },
  { name: "Thomas Mai", role: "Governance", linkedin: "https://www.linkedin.com/in/thomas-steglehner-2b41b0317", img: "/assets/Thomas.jpeg" },
];

// ── COLLABORATOR CARD ACCENT COLOURS ──────────────────────────────────────
const ACCENT_COLORS = [
  "#D42B27", "#7B4B9E", "#4E83B8", "#059669", "#f97316",
  "#7C3AED", "#06b6d4", "#D42B27", "#4E83B8",
];

// ── DRIVER CARD — portrait, full-bleed, name overlaid ─────────────────────
function DriverCard({ name, role, linkedin, img, index }: Collaborator & { index: number }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const color = ACCENT_COLORS[index % ACCENT_COLORS.length];

  const inner = (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 340, damping: 22 }}
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{ aspectRatio: "2/3", boxShadow: "0 2px 14px rgba(0,0,0,0.09)" }}
    >
      {/* Photo */}
      <div className="absolute inset-0 bg-slate-200">
        {img ? (
          <Image src={img} alt={name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 640px) 50vw, 20vw" />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(160deg, ${color}50, ${color}20)` }}>
            <span className="font-black text-4xl" style={{ color: `${color}bb` }}>{initials}</span>
          </div>
        )}
      </div>
      {/* Gradient overlay bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
      {/* Top colour bar */}
      <div className="absolute top-0 inset-x-0 h-1" style={{ background: color }} />
      {/* Name + role */}
      <div className="absolute inset-x-0 bottom-0 p-3.5">
        <p className="text-white font-bold text-[13px] leading-tight drop-shadow">{name}</p>
        <span className="inline-block mt-1.5 px-2 py-[3px] rounded-full text-[9px] font-bold uppercase tracking-wider text-white" style={{ background: color }}>
          {role}
        </span>
      </div>
      {/* LinkedIn on hover */}
      {linkedin && (
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#0A66C2">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
            </svg>
          </div>
        </div>
      )}
    </motion.div>
  );

  if (linkedin) return <a href={linkedin} target="_blank" rel="noreferrer" className="block">{inner}</a>;
  return inner;
}

// ── PROJECT PERSON CARD — horizontal, clean ───────────────────────────────
function ProjectPersonCard({ name, role, linkedin, img, imgPosition = "top" }: Collaborator) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  const inner = (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/[0.07] shadow-sm hover:shadow-md hover:border-[#4E83B8]/30 transition-all cursor-pointer group"
    >
      <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 ring-2 ring-[#4E83B8]/20">
        {img ? (
          <Image src={img} alt={name} fill className={`object-cover object-${imgPosition}`} sizes="56px" />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-bold text-white text-base" style={{ background: "linear-gradient(135deg, #4E83B8, #7B4B9E)" }}>
            {initials}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-black/90 leading-tight">{name}</p>
        <span className="inline-block mt-1.5 text-[10px] font-bold uppercase tracking-wide text-[#4E83B8] bg-[#4E83B8]/10 border border-[#4E83B8]/20 px-2.5 py-0.5 rounded-full">
          {role}
        </span>
      </div>
      {linkedin && (
        <svg className="flex-shrink-0 text-black/20 group-hover:text-[#4E83B8] transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      )}
    </motion.div>
  );

  if (linkedin) return <a href={linkedin} target="_blank" rel="noreferrer" className="block">{inner}</a>;
  return inner;
}

// ── THOUGHT LEADER CARD — premium editorial ────────────────────────────────
function ThoughtLeaderCard({ name, role, linkedin, img }: Collaborator) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  const inner = (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-black/[0.07] shadow-sm hover:shadow-md hover:border-amber-200 transition-all cursor-pointer group"
    >
      <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-amber-200/60">
        {img ? (
          <Image src={img} alt={name} fill className="object-cover object-top" sizes="56px" />
        ) : (
          <div className="w-full h-full flex items-center justify-center font-bold text-white text-base" style={{ background: "linear-gradient(135deg, #D97706, #D42B27)" }}>
            {initials}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-black/90 leading-tight">{name}</p>
        <span className="inline-block mt-1.5 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-0.5 rounded-full">
          {role}
        </span>
      </div>
      {linkedin && (
        <svg className="flex-shrink-0 text-black/20 group-hover:text-amber-500 transition-colors" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      )}
    </motion.div>
  );

  if (linkedin) return <a href={linkedin} target="_blank" rel="noreferrer" className="block">{inner}</a>;
  return inner;
}

// ── INTERN CARD — compact horizontal pill ────────────────────────────────
const PROJECT_COLORS: Record<string, string> = {
  EV:  "#16a34a",
  Zut: "#3b82f6",
};

function InternCard({ name, role, linkedin, img, index }: Collaborator & { index: number }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const col = ACCENT_COLORS[index % ACCENT_COLORS.length];
  const accent = PROJECT_COLORS[role] ?? col;

  const inner = (
    <motion.div
      whileHover={{ scale: 1.04, y: -3 }}
      transition={{ type: "spring", stiffness: 380, damping: 24 }}
      className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 rounded-full bg-white border border-black/[0.07] shadow-sm hover:shadow-md cursor-pointer group"
    >
      {/* Avatar */}
      <div
        className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 relative"
        style={{ boxShadow: `0 0 0 3px ${accent}50` }}
      >
        {img ? (
          <Image src={img} alt={name} fill className="object-cover object-top" sizes="56px" />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-[13px] font-black text-white"
            style={{ background: `linear-gradient(135deg, ${accent}, ${accent}bb)` }}
          >
            {initials}
          </div>
        )}
      </div>

      {/* Name + role tag */}
      <div className="flex flex-col gap-0.5">
        <span className="text-[13px] font-semibold text-black/85 whitespace-nowrap leading-none">{name}</span>
        <span className="text-[10px] font-bold uppercase tracking-wide leading-none" style={{ color: accent }}>{role}</span>
      </div>

      {/* LinkedIn on hover */}
      {linkedin && (
        <svg
          width="13" height="13" viewBox="0 0 24 24" fill="#0A66C2"
          className="flex-shrink-0 opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity ml-1"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
        </svg>
      )}
    </motion.div>
  );

  if (linkedin) return <a href={linkedin} target="_blank" rel="noreferrer">{inner}</a>;
  return inner;
}

const imgZutIsland = "/assets/Zutproject.jpeg";

const fadeInUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

// ── PROJECT CARD — photo front, unfoldable benefits ────────────────────────
type ProjectData = {
  tag: string; topColor: string; accent: string; img?: string; title: string;
  label: string; icon: string; labelGradient: string; desc: string;
  impact: string; href: string; benefits: string[]; country?: string;
  /** Notice shown when the project has concluded; also switches the status pill to "Ended". */
  ended?: string;
};

function ProjectCard({ p, i, noDelay }: { p: ProjectData; i: number; noDelay?: boolean }) {
  const [open, setOpen] = useState(false);
  const isEnded = Boolean(p.ended);
  const isLive = !isEnded && p.tag !== "Coming soon";

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: noDelay ? 0 : i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl overflow-hidden border border-black/[0.07] flex flex-col"
      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.08)" }}
    >
      {/* ── Photo ── */}
      <div className="relative h-44 flex-shrink-0 overflow-hidden group">
        {p.img ? (
          <Image src={p.img} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 85vw, 25vw" />
        ) : (
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${p.topColor}55 0%, ${p.accent}33 100%)` }} />
        )}
        {/* Status badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-sm border ${isEnded ? "bg-black/50 text-slate-300 border-slate-400/40" : isLive ? "bg-black/50 text-emerald-300 border-emerald-400/40" : "bg-black/50 text-amber-300 border-amber-400/40"}`}>
            <span className={`w-1.5 h-1.5 rounded-full inline-block ${isEnded ? "bg-slate-400" : isLive ? "bg-emerald-400" : "bg-amber-400 animate-pulse"}`} />
            {isEnded ? "Ended" : isLive ? "Live" : "Coming soon"}
          </span>
        </div>
        {/* iRWA type label */}
        <div className="absolute inset-x-0 bottom-0 z-10 pt-10 pb-3.5 px-4 bg-gradient-to-t from-black/85 to-transparent">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-[11px] font-black" style={{ background: p.labelGradient }}>
            <span>{p.icon}</span>{p.label}
          </span>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-baseline gap-2">
          <h3 className="text-lg font-bold text-black leading-tight" style={{ wordBreak: "keep-all" }}>{p.title}</h3>
          {p.country && <span className="text-[10px] font-semibold text-black/35 uppercase tracking-wide flex-shrink-0">{p.country}</span>}
        </div>
        {p.ended && (
          <p className="px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-600">
            {p.ended}
          </p>
        )}
        <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>

        {/* Unfold toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-between w-full py-2 px-3 rounded-xl text-xs font-bold transition-all duration-200 hover:opacity-80"
          style={{ color: p.accent, background: `${p.topColor}22`, border: `1px solid ${p.topColor}44` }}
        >
          <span>What you get</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            style={{ display: "inline-block", lineHeight: 1 }}
          >
            ↓
          </motion.span>
        </button>

        {/* Animated bullet list */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2 pt-1 pb-2">
                {p.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.accent }} />
                    {b}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="mt-auto pt-3 border-t border-black/[0.05] flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{p.impact}</span>
          {p.href ? (
            <a href={p.href} target="_blank" rel="noreferrer"
              className="px-3.5 py-1.5 rounded-lg text-white text-xs font-bold hover:opacity-85 transition"
              style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}>
              View →
            </a>
          ) : (
            <span className="text-xs text-slate-400 font-medium">Coming soon</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}


const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const viewportOnce = { once: true, amount: 0.25 } as const;
const viewportCards = { once: true, amount: 0.35 } as const;


export default function ResponsiveBackground() {
  const reduceMotion = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setHeroInView(entries[0]?.isIntersecting ?? true),
      { root: null, threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const CYCLING_WORDS = [
    "Love", "Belief", "Culture", "Passion", "Belonging", "Identity",
    "Ideology", "Faith", "Opinion", "Values", "Happiness", "Empowerment",
    "Joy", "Kindness", "Heritage", "Trust", "Community", "Purpose", "Provenance",
  ];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setWordIndex((i) => (i + 1) % CYCLING_WORDS.length),
      3000
    );
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start", dragFree: false });
  const [emblaIndex, setEmblaIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setEmblaIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  const handleEmailSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) return;
      const subject = encodeURIComponent("iRWA Enquiry");
      const body = encodeURIComponent(`Hi Olinga,\n\nI'd like to find out more about building an iRWA project.\n\nMy email: ${email}\n\nLooking forward to hearing from you.`);
      window.location.href = `mailto:olinga.taeed@cceg.org.uk?subject=${subject}&body=${body}`;
      setEmailSent(true);
    },
    [email]
  );

  const PROJECTS = [
    {
      tag: "ESG",
      topColor: "#6ee7b7",
      accent: "#059669",
      badgeGradient: "from-emerald-500 to-teal-600",
      img: "/assets/bean-you.jpg",
      title: "Bean You",
      country: "Kenya",
      label: "Our pilot iRWA",
      icon: "☕",
      labelGradient: "linear-gradient(135deg, #064e3b, #059669)",
      desc: "Connecting coffee drinkers to Kenyan farmers. 15,000 acres of emotional connection.",
      impact: "Health, education, tech centres",
      href: "https://irwapilot.digital",
      ended: "This pilot project ended August 2026",
      benefits: [
        "Farm visit experience in Kenya",
        "Coffee subscription discounts",
        "Direct farmer impact updates",
        "Tier-based brand partner perks",
      ],
    },
    {
      tag: "Peace",
      topColor: "#7dd3fc",
      accent: "#0284c7",
      badgeGradient: "from-sky-500 to-indigo-600",
      img: imgZutIsland,
      title: "Zut Island",
      country: "Croatia",
      label: "Our smallest iRWA",
      icon: "🏝",
      labelGradient: "linear-gradient(135deg, #0c4a6e, #0284c7)",
      desc: "Olive trees on a Croatian island. Mediation and wellbeing \u2013 Peace \u2013 through nature.",
      impact: "Meditation & wellbeing centres",
      href: "https://zut.digital",
      benefits: [
        "Island meditation retreat access",
        "Wellbeing centre membership",
        "Olive oil harvest participation",
        "Tier-based island experiences",
      ],
    },
    {
      tag: "Live",
      topColor: "#D97706",
      accent: "#b45309",
      badgeGradient: "from-amber-500 to-yellow-600",
      img: "/assets/Dali.jpeg",
      title: "Salvador Dal\u00ed",
      country: "Spain",
      label: "Most prestigious iRWA",
      icon: "✦",
      labelGradient: "linear-gradient(135deg, #78350f, #d97706)",
      desc: "A painting bought for \u20ac150 from a Spanish antique shop, later authenticated as Salvador Dal\u00ed's earliest surrealist work \u2014 painted in 1921 at age 17. Valued at $150m.",
      impact: "Cultural heritage & art access",
      href: "https://www.dalidigital.art/",
      benefits: [
        "Co-ownership of authenticated art provenance",
        "Private exhibition & gallery access",
        "Surrealist cultural event invitations",
        "Tier-based art loan programme access",
      ],
    },
    {
      tag: "Live",
      topColor: "#6ee7b7",
      accent: "#059669",
      badgeGradient: "from-emerald-500 to-teal-600",
      img: "/assets/ev-mineral.jpg",
      title: "EV Minerals",
      country: "Germany",
      label: "Our largest iRWA",
      icon: "⚡",
      labelGradient: "linear-gradient(135deg, #1e293b, #475569)",
      desc: "Connecting EV drivers to ethical mineral sourcing over 1 million km².",
      impact: "Child education & health centres",
      href: "https://www.evirwa.digital/",
      benefits: [
        "Ethical sourcing certificates",
        "EV partner charging discounts",
        "Community governance voting",
        "Education centre access",
      ],
    },
    {
      tag: "Live",
      topColor: "#f59e0b",
      accent: "#d97706",
      badgeGradient: "from-yellow-500 to-amber-600",
      img: "/assets/Gold.jpg",
      title: "Gold Mining",
      country: "Colombia",
      label: "1st South America",
      icon: "⛏",
      labelGradient: "linear-gradient(135deg, #78350f, #d97706)",
      desc: "Ethical gold mining connecting communities to conscious consumers across South America.",
      impact: "Community livelihoods & local economies",
      href: "https://mantomineral.io/",
      benefits: [
        "Certified ethical sourcing",
        "Community impact reports",
        "Governance participation",
        "Tier-based mining experience access",
      ],
    },
    {
      tag: "Live",
      topColor: "#f9a8d4",
      accent: "#db2777",
      badgeGradient: "from-pink-500 to-rose-600",
      img: "/assets/Gender Senegal.png",
      title: "Women Fund",
      country: "Senegal",
      label: "Gender focus",
      icon: "♀",
      labelGradient: "linear-gradient(135deg, #831843, #db2777)",
      desc: "Empowering women-led initiatives across Senegal through community participation and values-aligned funding.",
      impact: "Gender equity & community resilience",
      href: "https://maamndeyy.org/",
      benefits: [
        "Direct women-led project support",
        "Community network access",
        "Impact tracking dashboard",
        "Tier-based experience rewards",
      ],
    },
    {
      tag: "Live",
      topColor: "#93c5fd",
      accent: "#2563eb",
      badgeGradient: "from-blue-500 to-indigo-600",
      img: "/assets/Building management.png",
      title: "Building Management",
      country: "Switzerland",
      label: "Total Value Hardware",
      icon: "🏢",
      labelGradient: "linear-gradient(135deg, #1e3a8a, #2563eb)",
      desc: "Integrating intangible value into physical building management systems — total value hardware.",
      impact: "Smart buildings & sustainable infrastructure",
      href: "https://octagram.eu/",
      benefits: [
        "Smart building access credits",
        "Sustainability reporting",
        "IoT participation tokens",
        "Tier-based facility benefits",
      ],
    },
    {
      tag: "Live",
      topColor: "#bbf7d0",
      accent: "#15803d",
      badgeGradient: "from-green-600 to-emerald-700",
      img: "/assets/Bio Fuel.jpg",
      title: "Black Pellet Biofuel",
      country: "Canada",
      label: "Indigenous People",
      icon: "🌿",
      labelGradient: "linear-gradient(135deg, #14532d, #15803d)",
      desc: "Indigenous-led biofuel innovation connecting communities to clean energy and sustainable forestry.",
      impact: "Indigenous sovereignty & clean energy",
      href: "https://www.powerwoodcanadacorp.com/",
      benefits: [
        "Indigenous community revenue share",
        "Clean energy impact certificates",
        "Governance rights",
        "Tier-based community access",
      ],
    },
    {
      tag: "Live",
      topColor: "#fdba74",
      accent: "#ea580c",
      badgeGradient: "from-orange-500 to-red-600",
      img: "/assets/Africa Community.png",
      title: "Africa Community",
      label: "The Afro Way",
      icon: "🌍",
      labelGradient: "linear-gradient(135deg, #7c2d12, #ea580c)",
      desc: "Building a values-aligned digital community across the African diaspora.",
      impact: "Cultural identity & pan-African connection",
      href: "https://www.afrocom.app/",
      benefits: [
        "Community network membership",
        "Cultural event access",
        "Diaspora collaboration tools",
        "Tier-based cultural rewards",
      ],
    },
    {
      tag: "Live",
      topColor: "#c4b5fd",
      accent: "#7c3aed",
      badgeGradient: "from-violet-500 to-purple-700",
      img: "/assets/iRWA Africa.png",
      title: "iRWA Africa",
      country: "Africa",
      label: "Digital Infrastructure",
      icon: "📡",
      labelGradient: "linear-gradient(135deg, #4c1d95, #7c3aed)",
      desc: "Deploying iRWA digital infrastructure across the African continent.",
      impact: "Digital inclusion & economic participation",
      href: "https://irwa.africa/",
      benefits: [
        "Pan-African ecosystem access",
        "Digital onboarding tools",
        "Infrastructure participation tokens",
        "Tier-based network rewards",
      ],
    },
    {
      tag: "Live",
      topColor: "#fda4af",
      accent: "#e11d48",
      badgeGradient: "from-rose-500 to-red-600",
      img: "/assets/We R The Nomads.jpeg",
      title: "We R The Nomads",
      label: "Cultural Partnership",
      icon: "🎬",
      labelGradient: "linear-gradient(135deg, #881337, #e11d48)",
      desc: "Season of the Witch, the new feature film by Iranian artist and filmmaker Firouz FarmanFarmaian, brings together We R The Nomads and iRWA in a cultural and production partnership — exploring new models for financing independent cinema and connecting film, music and art with a global community.",
      impact: "Independent cinema & cultural community",
      href: "https://www.werthenomads.com/",
      benefits: [
        "Behind-the-scenes production access",
        "Film, music & art community membership",
        "Premiere & screening event invitations",
        "Tier-based cultural experience rewards",
      ],
    },
    {
      tag: "Live",
      topColor: "#67e8f9",
      accent: "#0891b2",
      badgeGradient: "from-cyan-500 to-blue-600",
      img: "/assets/chengdunew.jpeg",
      title: "ACTC 文化交流 (Cultural Exchange)",
      country: "China – Australia",
      label: "Charity Partnership",
      icon: "🤝",
      labelGradient: "linear-gradient(135deg, #164e63, #0891b2)",
      desc: "This is a cultural exchange programme between 5 cities in Australia, 5 cities in China, starting with Melbourne and Chengdu, with the ultimate vision of building centres populated by services for the Chinese community.",
      impact: "Cultural exchange & community education",
      href: "https://china.com.au",
      benefits: [
        "文化交流 (Cultural Exchange)",
        "社区教育 (Community Education)",
        "社区参与 (Community Engagement)",
        "教育参访 (Education Visits)",
      ],
    },
    {
      tag: "Live",
      topColor: "#86efac",
      accent: "#16a34a",
      badgeGradient: "from-green-500 to-emerald-600",
      img: "/assets/diya-eco-farms.jpg",
      title: "Diya Eco Farms",
      country: "South Africa",
      label: "Regenerative Farming",
      icon: "🥬",
      labelGradient: "linear-gradient(135deg, #14532d, #16a34a)",
      desc: "Fast-growing, consistently supplied vegetables from the Eastern Cape, connecting South African growers with buyers and retailers through reliable wholesale supply.",
      impact: "Food security & rural livelihoods",
      href: "https://diya-eco-farms.com/",
      benefits: [
        "Farm-to-market produce updates",
        "Grower community impact reports",
        "Seasonal harvest experiences",
        "Tier-based partner perks",
      ],
    },
    {
      tag: "Live",
      topColor: "#a5b4fc",
      accent: "#4f46e5",
      badgeGradient: "from-indigo-500 to-violet-600",
      img: "/assets/metagrammar-collective-banner.jpg",
      title: "The Metagrammar Collective",
      country: "Austria",
      label: "Research Collective",
      icon: "∞",
      labelGradient: "linear-gradient(135deg, #312e81, #4f46e5)",
      desc: "Where faith becomes research. A non-profit association exploring the eight functions that recur across religion, philosophy and science. Owned by its members, honest in its results.",
      impact: "Interdisciplinary research & knowledge",
      href: "https://www.metagrammar.org/",
      benefits: [
        "Vote on how every euro is spent",
        "Free access to USI Personal",
        "Early access to papers, including negative results",
        "Take part in studies and blind tests",
        "Dialogue with Jewish, Christian and Muslim scholars",
      ],
    },
    {
      tag: "Live",
      topColor: "#7dd3fc",
      accent: "#0369a1",
      badgeGradient: "from-sky-500 to-blue-700",
      img: "/assets/h2o-montbrio.jpg",
      title: "H2O Montbri\u00f3 Global",
      country: "Spain",
      label: "Regenerative Living",
      icon: "💧",
      labelGradient: "linear-gradient(135deg, #0c4a6e, #0369a1)",
      desc: "An integrated three-phase ecosystem around a 4* thermal spa in Montbri\u00f3: 30 themed \u2018Art\u2019 hotel rooms, a concentric intergenerational masterplan of 528 homes, and a 5.5 ha interactive forest linked by a subterranean tunnel.",
      impact: "Intergenerational wellbeing & regenerative stewardship",
      href: "/assets/h2o-montbrio-integrated-ecosystem.pdf",
      benefits: [
        "Personal stays plus annual hotel revenue share",
        "100% transferable credit towards a Phase 2 home",
        "Thermal spa & wellness access",
        "Lifetime, inheritable stewardship rights",
      ],
    },
    {
      tag: "Live",
      topColor: "#fde047",
      accent: "#ca8a04",
      badgeGradient: "from-yellow-400 to-amber-500",
      img: "/assets/lemonpop-workshops.jpg",
      title: "Lemonpop Workshops",
      country: "UK",
      label: "Creative Wellbeing",
      icon: "🎨",
      labelGradient: "linear-gradient(135deg, #713f12, #ca8a04)",
      desc: "Self-development through the creative arts: workshops that use creativity to support wellbeing and human development.",
      impact: "Creative arts & human development",
      href: "https://www.lemonpopworkshops.com/",
      benefits: [
        "Creative workshop access",
        "Wellbeing programme membership",
        "Community showcase events",
        "Tier-based creative experience rewards",
      ],
    },
  ];

  const rewards = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      title: "Instant Rewards",
      desc: "Brand discounts, partner perks, and prize draws activate the moment you participate. Your conviction pays off immediately.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Real Experiences",
      desc: "On-site farm visits, island retreats, and immersive brand encounters. Participation earns access, not just points.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      ),
      title: "Tier Recognition",
      desc: "Entry, Mid, and VIP tiers unlock deeper access and status. The more you believe, the more the ecosystem gives back.",
    },
  ];

  const faqs = [
    {
      q: "What is an iRWA token?",
      a: "An iRWA token represents your emotional connection to a project — a coffee farm, an island, a cause. It's not equity or debt. It's a tokenized belief that earns you real benefits.",
    },
    {
      q: "How is this different from a loyalty programme?",
      a: "Loyalty points expire, stay locked in one brand, and can't be traded. iRWA tokens are on-chain, transferable, and work across multiple projects in the ecosystem.",
    },
    {
      q: "How is iRWA different from traditional RWA?",
      a: "Traditional RWAs represent physical ownership and financial returns — property, bonds, commodities. iRWAs tokenize emotional value and access rights. No ownership, no speculation, just rewarded participation.",
    },
    {
      q: "Is iRWA regulated?",
      a: "iRWA tokens represent soft assets and emotional connections — not financial instruments. This makes them generally outside the scope of traditional financial regulation. Indeed, in 2025 the UK Financial Conduct Authority and Bank of England confirmed in writing that iRWA is a new asset class and falls outside their regulatory authority.",
    },
    {
      q: "How do I participate in a project?",
      a: "Connect a wallet, choose a project you believe in, and hold its token. Benefits activate automatically based on your tier. No trading required.",
    },
    {
      q: "Can I build my own iRWA project?",
      a: "Yes. If you have a community, cause, or brand with genuine belief behind it, we can help you define and mint your token. Reach out via the demo request below.",
    },
    {
      q: "Where is SER listed?",
      a: "SER (Seratio) is listed on CEX BiFinance (bifinance.com), DEX UniSwap (uniswap.org) and CEX BIMExchange (exchange.bim.finance). You can trade directly on any of these platforms.",
    },
  ];

  const stickyLabel = heroInView ? "Explore Projects" : "Request a demo";
  const stickyHref = heroInView ? "#projects" : "#cta";

  return (
    <div className="bg-white relative w-full min-h-screen text-[#0b0f19]">
      <SiteHeader currentPath="/" />

      {/* Contextual sticky CTA (mobile) */}
      <div
        className="md:hidden fixed left-0 right-0 z-40 px-4"
        style={{ bottom: "max(env(safe-area-inset-bottom), 12px)" }}
      >
        <div className="mx-auto max-w-md">
          <a
            href={stickyHref}
            className="group flex items-center justify-between rounded-2xl bg-white border border-black/10 shadow-xl shadow-black/10 px-5 py-4"
          >
            <span className="font-bold text-[#0b0f19]">{stickyLabel}</span>
            <span
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm transition group-hover:scale-105"
              style={{ background: "#D42B27" }}
            >
              →
            </span>
          </a>
        </div>
      </div>

      {/* ─── HERO ────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        ref={heroRef}
        className="relative flex flex-col overflow-hidden bg-[#fafafa]"
        style={{ minHeight: "calc(100vh - 64px)" }}
      >
        {/* Soft warm orb — top left */}
        <div className="absolute pointer-events-none"
          style={{ top: -60, left: -80, width: 480, height: 380,
            background: "radial-gradient(circle, #D42B27 0%, transparent 68%)",
            opacity: 0.11, filter: "blur(80px)" }} />
        {/* Soft cool orb — right */}
        <div className="absolute pointer-events-none"
          style={{ top: -20, right: -80, width: 520, height: 440,
            background: "radial-gradient(circle, #4E83B8 0%, transparent 68%)",
            opacity: 0.09, filter: "blur(100px)" }} />

        {/* ── Two-column grid ── */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto w-full">

          {/* LEFT — text, below carousel on mobile */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
            className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left px-6 sm:px-10 lg:pl-12 lg:pr-6 pt-4 pb-12 lg:py-0 order-2 lg:order-1"
          >
            {/* Cycling word */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="mb-3 w-full"
              style={{ height: "clamp(68px, 14.4vw, 108px)", clipPath: "inset(0 -300px)" }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={CYCLING_WORDS[wordIndex]}
                  className="block font-black tracking-tighter select-none"
                  style={{
                    fontSize: "clamp(56px, 12vw, 88px)",
                    lineHeight: 1.2,
                    paddingRight: "0.08em",
                    background: "linear-gradient(90deg, #D42B27 0%, #7B4B9E 50%, #4E83B8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-110%", opacity: 0 }}
                  transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                >
                  {CYCLING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Supporting line */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="text-slate-500 text-lg leading-snug mb-8 max-w-[300px] lg:max-w-xs"
            >
              has value. We put it on&#8209;chain.
            </motion.p>

            {/* CTA */}
            <motion.a
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              href="#cta"
              className="hidden sm:inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white hover:opacity-90 hover:scale-[1.02] transition-all active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)", boxShadow: "0 4px 14px rgba(212,43,39,0.22)" }}
            >
              Get Started →
            </motion.a>

            {/* Total value tagline */}
            <motion.p
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } }}
              className="hidden sm:block text-base md:text-lg text-slate-700 leading-relaxed max-w-sm lg:max-w-md mt-8 lg:text-left text-center"
            >
              <span className="font-bold">Money, Land, Diamonds, Gold has value</span>
              {" "}… but so does{" "}
              <span className="font-bold">Love, Happiness, Friendship, Hope.</span>
              {" "}We capture{" "}
              <span className="font-bold">Total Value – both tangible and intangible assets.</span>
            </motion.p>
          </motion.div>

          {/* RIGHT — carousel, top on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center px-6 sm:px-10 lg:px-8 pt-16 sm:pt-12 lg:pt-0 pb-10 lg:pb-0 order-1 lg:order-2"
          >
            <div
              className="relative w-full max-w-[520px] overflow-hidden rounded-[36px] p-5 sm:p-7"
              style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.85)",
                boxShadow: "0 30px 80px rgba(212,43,39,0.14), 0 8px 24px rgba(0,0,0,0.06)",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none rounded-[36px]"
                style={{
                  background: "linear-gradient(135deg, rgba(212,43,39,0.07) 0%, transparent 50%, rgba(78,131,184,0.05) 100%)",
                }}
              />
              <div className="relative">
                <Hero3DCarousel />
              </div>
            </div>
          </motion.div>

        </div>

        {/* ── Tagline divider ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="relative z-10 border-t border-gray-100 bg-white px-6 sm:px-10 lg:px-16 py-8 md:py-10 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-7xl mx-auto w-full"
        >
          <p className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-gray-900 text-center sm:text-left leading-tight">
            Tokenize the{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
            >
              connection
            </span>{" "}
            — not the asset.
          </p>
          <a
            href="#cta"
            className="hidden sm:block shrink-0 px-7 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition active:scale-[0.98] whitespace-nowrap"
            style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
          >
            Build with us
          </a>
        </motion.div>
      </section>

      {/* ─── BREAKOUT QUOTE ──────────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reduceMotion ? 0 : 0.9 }}
        className="overflow-hidden relative"
      >
        {/* Part 1: Fractional Ownership — white bg */}
        <div className="bg-white px-6 lg:px-24 py-16 md:py-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.7 }}
              >
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27] mb-4">
                  A new kind of ownership
                </span>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-6">
                  Fractional<br />Ownership?
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.15 }}
                className="text-slate-600 text-lg md:text-xl leading-relaxed"
              >
                When you donate to a Panda, or a Child, you pay for the Connection.
                You don&apos;t own the Panda. You don&apos;t own the Child. But you hold
                something real — an emotional stake, a piece of a story, a belonging
                that no ledger could have captured before.
              </motion.p>
            </div>
          </div>
        </div>

        {/* Part 2: You can't tax love — red bg */}
        <div className="bg-[#D42B27] px-6 lg:px-24 py-16 md:py-20 relative overflow-hidden">
          {/* Decorative circle */}
          <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-white/[0.05] pointer-events-none" aria-hidden />
          <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-white/[0.04] pointer-events-none" aria-hidden />

          <div className="max-w-5xl mx-auto relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.7 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
            >
              "You can&apos;t tax love."
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.3 }}
              className="text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed"
            >
              Intangible assets is a new asset class which already shapes the world —
              brand loyalty, cultural heritage, community belief. We make them
              measurable, transactable, and rewarding for the people who care most.
            </motion.p>
          </div>
        </div>
      </motion.section>

      {/* ─── SECTION BREAKER ─────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-white py-10 flex flex-col items-center justify-center gap-3">
        {/* Animated gradient line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-[2px] rounded-full origin-left"
          style={{ background: "linear-gradient(90deg, #D42B27, #7B4B9E, #4E83B8)" }}
        />
        {/* Pulsing orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="relative flex items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.6, 1], opacity: [0.35, 0, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-5 h-5 rounded-full"
            style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full relative z-10"
            style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
          />
        </motion.div>
        {/* Animated gradient line (right) */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-[2px] rounded-full origin-right"
          style={{ background: "linear-gradient(270deg, #D42B27, #7B4B9E, #4E83B8)" }}
        />
      </div>

      {/* ─── PROJECTS ────────────────────────────────────────────────────── */}
      <motion.section
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="scroll-mt-24 bg-white px-6 lg:px-24 py-20 border-t border-black/[0.04]"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27] mb-3">
              A sample of our 20+ projects
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Projects people believe in
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto mt-3">
              Each started as a belief. Now exchange-traded.
            </p>
          </div>

          {/* ── Mobile swiper ── */}
          <div className="md:hidden">
            <div ref={emblaRef} className="overflow-hidden -mx-6 px-6">
              <div className="flex gap-4">
                {PROJECTS.map((p, i) => (
                  <div key={p.title} className="flex-[0_0_85%]">
                    <ProjectCard p={p as ProjectData} i={i} noDelay />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center gap-2 mt-5">
              {PROJECTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === emblaIndex ? "w-6 bg-[#D42B27]" : "w-1.5 bg-slate-200"}`}
                  aria-label={`Go to project ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* ── Tablet + Desktop ── */}
          <div className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.title} p={p as ProjectData} i={i} />
            ))}
          </div>
        </div>
      </motion.section>

      {/* ─── WHAT BELIEF EARNS YOU ───────────────────────────────────────── */}
      <motion.section
        id="participation"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="scroll-mt-24 bg-white px-4 md:px-8 lg:px-24 py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto">
          {/* Two-column: left = header + cards, right = EcosphereGraph portal */}
          <div className="flex flex-col lg:flex-row gap-10 xl:gap-14 items-start">

            {/* ── Left column: label, heading, cards ── */}
            <div className="flex-1 min-w-0 space-y-8">
              <div className="space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27]">
                  What you get
                </span>
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                  What belief earns you
                </h2>
                <p className="text-slate-500 max-w-lg">
                  Hold a token. Earn real access, real rewards, and real recognition — not just points.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
                {rewards.map((card, i) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-3 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D42B27] to-[#4E83B8] flex items-center justify-center shadow-sm">
                      {card.icon}
                    </div>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ── Right column: EcosphereGraph in dark-blue container ── */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
              className="w-full lg:w-[420px] xl:w-[480px] shrink-0 rounded-3xl overflow-hidden relative"
              style={{
                background: "linear-gradient(150deg, #060d1c 0%, #0a1428 55%, #071020 100%)",
                boxShadow: "0 8px 48px rgba(78,131,184,0.18), 0 2px 12px rgba(0,0,0,0.3)",
                border: "1px solid rgba(78,131,184,0.20)",
              }}
            >
              {/* Subtle top glow accent */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(78,131,184,0.28) 0%, transparent 70%)" }}
                aria-hidden
              />
              {/* Graph */}
              <div className="relative z-10 p-6 md:p-8">
                <EcosphereGraph />
              </div>
              {/* Bottom label */}
              <div className="relative z-10 px-6 pb-5 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4E83B8]/70">
                  iRWA Ecosystem
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </motion.section>


      {/* ─── CONCEPT — human rewrite, no formula ─────────────────────────── */}
      <motion.section
        id="concept"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="scroll-mt-24 bg-white px-4 md:px-8 lg:px-24 py-12 md:py-20 lg:py-28"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUpVariants}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27]">
              The philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Markets forgot something
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              For thousands of years, people have built movements around belief — religions, football clubs, cultural icons. Markets never found a way to reward the people who believed first. iRWA does.
            </p>
          </motion.div>

          {/* Old way / New way — human contrast */}
          <div className="relative grid md:grid-cols-2 gap-6">
            {/* VS connector — desktop only */}
            <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-center justify-center z-10 pointer-events-none">
              <div className="flex flex-col items-center gap-1">
                <div className="w-px h-12 bg-gradient-to-b from-transparent to-slate-300" />
                <span className="w-9 h-9 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center text-xs font-black text-slate-400 shadow-sm">
                  VS
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-slate-300 to-transparent" />
              </div>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportCards}
              variants={fadeInUpVariants}
              transition={{ duration: reduceMotion ? 0 : 0.6 }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-5"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">The old way</p>
              <div className="space-y-4">
                {[
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
                    text: "You love a brand. You buy their products. You get nothing back.",
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
                    text: "Value flows to shareholders and executives, not believers.",
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
                    text: "Your loyalty is invisible — unmeasured, unrecognised, unrewarded.",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex gap-3 items-start">
                    <span className="mt-0.5 text-slate-400 flex-shrink-0">{item.icon}</span>
                    <p className="text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportCards}
              variants={fadeInUpVariants}
              transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.1 }}
              className="bg-gradient-to-br from-rose-50 to-orange-50 rounded-3xl p-8 border border-rose-200 space-y-5"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#D42B27]">The iRWA way</p>
              <div className="space-y-4">
                {[
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
                    text: "You love a project. You hold a token. Your belief earns you real benefits.",
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>,
                    text: "Rewards flow to participants — discounts, experiences, and access.",
                  },
                  {
                    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
                    text: "Your conviction is on-chain, transferable, and permanently yours.",
                  },
                ].map((item) => (
                  <div key={item.text} className="flex gap-3 items-start">
                    <span className="mt-0.5 text-[#D42B27] flex-shrink-0">{item.icon}</span>
                    <p className="text-slate-700 leading-relaxed font-medium">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ─── THE SYSTEM ──────────────────────────────────────────────────── */}
      <motion.section
        id="system"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="scroll-mt-24 bg-[#f8fafc] px-6 lg:px-24 py-20"
      >
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27]">
              How it works
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              From belief to benefit
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              How the asset and the community come together to create real value.
            </p>
          </div>

          {/* ── The Asset ── */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 text-center">The Asset</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "01", desc: "Make a digital twin with brand consent. The asset ownership never changes." },
                { step: "02", desc: "Fractionalise the asset from pixels, 1m\u00b2, 3m\u00d73m, etc. The community to the asset is grown worldwide." },
                { step: "03", desc: "Establish which non-for-profit receives social impact funds. The greater social impact, the greater the financial reward." },
                { step: "04", desc: "Partner with aligned retailers, corporates, government to provide benefits, discounts, rights, experiences, etc." },
              ].map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative z-10 bg-white rounded-3xl border border-black/5 p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D42B27] to-[#4E83B8] mb-4 leading-none">
                    {s.step}
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── The Community ── */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 text-center">The Community</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Capture Values",  desc: "Through the App, the \u2018fan\u2019 states what s/hes stand for. Your beliefs, cause or culture are captured through AI within seconds." },
                { step: "02", title: "Connections",     desc: "We connect the individual to the asset, others in the community and aligned partners with benefits, experiences. More participation, more rewards." },
                { step: "03", title: "Participate",     desc: "Supporters are rewarded with tokens to signal alignment. Their conviction is measured and rewarded. \u2018Good\u2019 behaviour become transactable." },
                { step: "04", title: "Ecosystem",       desc: "Tokens are tradeable, verifiable, and interoperable across the ecosystem." },
              ].map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative z-10 bg-white rounded-3xl border border-black/5 p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D42B27] to-[#4E83B8] mb-4 leading-none">
                    {s.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </motion.section>

      {/* ─── COLLABORATORS ───────────────────────────────────────────────── */}
      <motion.section
        id="collaborators"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        variants={sectionVariants}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="scroll-mt-24 bg-[#f8fafc] px-4 md:px-8 lg:px-24 py-20 md:py-28 relative overflow-hidden"
      >
        {/* Brand blobs */}
        <div className="absolute -top-48 right-0 w-[700px] h-[700px] rounded-full bg-[#D42B27]/[0.04] blur-[160px] pointer-events-none" />
        <div className="absolute -bottom-48 -left-24 w-[600px] h-[600px] rounded-full bg-[#4E83B8]/[0.05] blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#7B4B9E]/[0.03] blur-[130px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">

          {/* ── SECTION HEADER ── */}
          <div className="mb-14 md:mb-20">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#D42B27] mb-3">The people</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight text-black leading-none mb-4">
              Collaborators
            </h2>
            <p className="text-black/45 text-base md:text-lg max-w-xl mb-8">
              The humans turning ideas into real-world assets.
            </p>
            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { n: DRIVERS.length, label: "Drivers", color: "#D42B27" },
                { n: COLLAB_PROJECTS.length, label: "Project leads", color: "#4E83B8" },
                { n: THOUGHT_LEADERS.length, label: "Thought Leaders", color: "#D97706" },
                { n: INTERNS.length, label: "Interns", color: "#15803d" },
              ].map(({ n, label, color }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="text-2xl font-black" style={{ color }}>{n}</span>
                  <span className="text-sm font-medium text-black/40">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── DRIVERS ── */}
          <div className="mb-16 md:mb-20">
            {/* Section divider label */}
            <div className="flex items-center gap-4 mb-8 md:mb-10">
              <div className="h-px flex-1 bg-gradient-to-r from-[#D42B27]/25 to-transparent" />
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27] px-4 py-1.5 rounded-full bg-[#D42B27]/[0.07] border border-[#D42B27]/15 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D42B27] inline-block" />
                Drivers — The Builders
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-[#7B4B9E]/20 to-transparent" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {DRIVERS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
                >
                  <DriverCard {...p} index={i} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── INTERNS ── */}
          <div className="mt-12 mb-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/40">Interns</span>
              <div className="h-px flex-1 bg-black/[0.08]" />
            </div>
            <div className="flex flex-wrap gap-3">
              {INTERNS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.3, delay: i * 0.07, ease: "easeOut" }}
                >
                  <InternCard {...p} index={i} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── PROJECTS + THOUGHT LEADERS ── */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-12">

            {/* Projects */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-[#4E83B8]/25 to-transparent" />
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#4E83B8] px-4 py-1.5 rounded-full bg-[#4E83B8]/[0.07] border border-[#4E83B8]/15 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4E83B8] inline-block" />
                  Projects
                </span>
                <div className="h-px w-6 bg-[#4E83B8]/15" />
              </div>
              <div className="space-y-3">
                {COLLAB_PROJECTS.map((p, i) => (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
                  >
                    <ProjectPersonCard {...p} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Thought Leaders */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-amber-400/25 to-transparent" />
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200/60 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                  Thought Leaders
                </span>
                <div className="h-px w-6 bg-amber-200/30" />
              </div>
              <div className="space-y-3">
                {THOUGHT_LEADERS.map((p, i) => (
                  <motion.div
                    key={p.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
                  >
                    <ThoughtLeaderCard {...p} />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* ── PARTNERS ── */}
          <div className="mt-16 md:mt-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-[#059669]/25 to-transparent" />
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#059669] px-4 py-1.5 rounded-full bg-[#059669]/[0.07] border border-[#059669]/20 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669] inline-block" />
                Partners
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#4E83B8]/15" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                {
                  name: "Wakanda",
                  sub: "Blockchain & Crypto",
                  href: "https://www.meetup.com/wakanda-blockchain-and-cryptocurrency-meet-up/",
                  gradient: "linear-gradient(135deg, #7B4B9E, #4E83B8)",
                  initial: "W",
                  logo: null,
                },
                {
                  name: "BiFinance",
                  sub: "CEX Exchange",
                  href: "https://www.bifinance.com/en_us/home",
                  gradient: "linear-gradient(135deg, #1a56db, #0ea5e9)",
                  initial: "B",
                  logo: "/assets/bifinance.png",
                },
                {
                  name: "Uniswap",
                  sub: "DEX Exchange",
                  href: "https://app.uniswap.org/?intro=true",
                  gradient: "linear-gradient(135deg, #FF007A, #FF69B4)",
                  initial: "U",
                  logo: "/assets/uniswap.png",
                },
                {
                  name: "BIM Exchange",
                  sub: "CEX Exchange",
                  href: "https://exchange.bim.finance/buy",
                  gradient: "linear-gradient(135deg, #f59e0b, #f97316)",
                  initial: "B",
                  logo: "/assets/bim exchange.png",
                },
              ].map((partner, i) => (
                <motion.a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
                  className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-black/[0.07] bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-center"
                >
                  {/* Logo area */}
                  <div className="w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                    style={{ background: partner.logo ? "#f8fafc" : partner.gradient, border: partner.logo ? "1px solid rgba(0,0,0,0.06)" : "none" }}>
                    {partner.logo ? (
                      <Image src={partner.logo} alt={partner.name} width={64} height={64} className="w-14 h-14 object-contain" />
                    ) : (
                      <span className="text-2xl font-black text-white">{partner.initial}</span>
                    )}
                  </div>
                  {/* Name + sub */}
                  <div>
                    <p className="font-bold text-[13px] text-black leading-tight">{partner.name}</p>
                    <p className="text-[10px] text-black/40 mt-0.5 uppercase tracking-wide">{partner.sub}</p>
                  </div>
                  {/* Arrow on hover */}
                  <svg className="opacity-0 group-hover:opacity-40 transition-opacity -mt-1" width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4.5M9.5 2.5V7.5" stroke="#0b0f19" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

        </div>
      </motion.section>

      {/* ─── FAQ ─────────────────────────────────────────────────────────── */}
      <motion.section
        id="faq"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="scroll-mt-24 bg-white px-4 md:px-8 lg:px-24 py-12 md:py-20 lg:py-28"
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeInUpVariants}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
            className="text-center space-y-4"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#D42B27]">
              Common questions
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={faq.q}
                className="bg-[#f8fafc] rounded-2xl border border-black/5 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left"
                >
                  <h3 className="text-lg md:text-xl font-bold pr-4">{faq.q}</h3>
                  <motion.span
                    animate={{ rotate: openFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="flex-shrink-0 text-[#D42B27]"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 md:px-8 pb-6 md:pb-8 text-slate-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ─── CTA — email input, no legal line ────────────────────────────── */}
      <motion.section
        id="cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="scroll-mt-24 bg-[#0b0f19] px-4 md:px-8 lg:px-24 py-16 md:py-24 lg:py-28 relative overflow-hidden"
      >
        <div className="absolute -top-48 right-0 w-[600px] h-[600px] bg-[#D42B27]/[0.07] blur-[120px] rounded-full pointer-events-none" />

        {/* Scrolling token ticker */}
        <div className="absolute top-0 left-0 right-0 overflow-hidden border-b border-white/10 pointer-events-none">
          <motion.div
            className="flex gap-10 py-2.5 text-xs font-mono text-white/40 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, rep) => (
              <span key={rep} className="flex gap-10">
                <span>BYOU <span className="text-emerald-400 font-semibold">▲ 2.4%</span></span>
                <span className="text-white/20">·</span>
                <span>ZUTT <span className="text-emerald-400 font-semibold">▲ 1.1%</span></span>
                <span className="text-white/20">·</span>
                <span>EVMN <span className="text-white/30">— TBA</span></span>
                <span className="text-white/20">·</span>
                <span>DALI <span className="text-emerald-400/70">— Live</span></span>
                <span className="text-white/20">·</span>
                <span>iRWA Exchange <span className="text-white/25">live</span></span>
                <span className="text-white/20">·</span>
                <span>1,059 holders <span className="text-rose-400 font-semibold">↑</span></span>
                <span className="text-white/20">·</span>
                <span>20+ projects <span className="text-white/25">on-chain</span></span>
                <span className="text-white/20">·</span>
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeInUpVariants}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="max-w-3xl mx-auto text-center space-y-8 relative z-10 pt-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Build your iRWA project
          </h2>
          <p className="text-white/65 text-base md:text-xl leading-relaxed">
            Drop your email and we'll reach out within 24 hours to explore what your values economy could look like.
          </p>

          {emailSent ? (
            <div className="rounded-2xl bg-white/10 border border-white/20 px-8 py-6 text-white font-semibold text-lg">
              Thanks — we'll be in touch soon.
            </div>
          ) : (
            <form
              onSubmit={handleEmailSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-2xl bg-white/10 border border-white/20 px-5 py-4 text-white placeholder-white/40 outline-none focus:border-[#D42B27] focus:bg-white/15 transition"
              />
              <button
                type="submit"
                className="rounded-2xl px-7 py-4 font-semibold text-white hover:opacity-90 transition whitespace-nowrap"
                style={{ background: "linear-gradient(135deg, #D42B27, #4E83B8)" }}
              >
                Get in touch
              </button>
            </form>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="/evolution"
              className="text-white/50 hover:text-white/80 text-sm transition underline underline-offset-4"
            >
              Read our story →
            </a>
          </div>
        </motion.div>
      </motion.section>

      <SiteFooter currentPath="/" withMobileSpacer />
    </div>
  );
}
