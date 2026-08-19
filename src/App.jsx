import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight, CheckCircle2, MessageCircle, Package,
  Store, Clock, Scissors, Smartphone, Mail, Users, Heart,
  TrendingUp, ShieldCheck, Star, Zap,
  BarChart2, Calendar, RefreshCw
} from 'lucide-react';
import './index.css';

/* =================== */
/* ANIMATION VARIANTS  */
/* =================== */
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } } };
const fadeLeft = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } } };
const fadeRight = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.88 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } };
const staggerSlow = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.18 } } };

const Reveal = ({ children, variants = fadeUp, className, style, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} variants={variants} initial="hidden"
      animate={inView ? 'visible' : 'hidden'} transition={{ delay }}
      className={className} style={style}>
      {children}
    </motion.div>
  );
};

const GmailIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ verticalAlign: 'middle', marginTop: '-2px' }}>
    <path d="M4.5 11.5L24 26L43.5 11.5" stroke="#EA4335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M43.5 35V11.5L24 26L4.5 11.5V35C4.5 37.2091 6.29086 39 8.5 39H39.5C41.7091 39 43.5 37.2091 43.5 35Z" stroke="#4285F4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const InstaIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ verticalAlign: 'middle', marginTop: '-2px' }}>
    <rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#instaGrad)" strokeWidth="2"/>
    <circle cx="12" cy="12" r="5" stroke="url(#instaGrad)" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.5" fill="url(#instaGrad)"/>
    <defs>
      <linearGradient id="instaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F58529" />
        <stop offset="0.3" stopColor="#DD2A7B" />
        <stop offset="0.7" stopColor="#8134AF" />
        <stop offset="1" stopColor="#515BD4" />
      </linearGradient>
    </defs>
  </svg>
);

/* =====================================================
   BOUTIQUE DESIGN #1 — WOODEN A-FRAME DRESS RACK
   Features:
     • Shared RackSVG (light + dark)
     • 4 color palettes — Boutique / Pastel / Jewel / Neon
     • Animated sparkle dots floating above the rack
     • 3D perspective tilt that follows the mouse
     • Woven fabric texture on wrapper (via CSS class)
   ===================================================== */
const WOOD_DARK = '#5C3317';
const WOOD_MID = '#7B4A22';
const WOOD_LIGHT = '#A0623A';
const WOOD_KNOB = '#4A2B10';

const PALETTES = [
  /* 0 Boutique */['#CE1483', '#157A6E', '#81F499', '#7C9EB2', '#D4A5C9', '#F4A261', '#B5432A', '#4E9CC2', '#9B5DE5', '#00B4A6', '#F7CE5B', '#E86BAD'],
  /* 1 Pastel   */['#FFB3C6', '#B5EAD7', '#C7CEEA', '#FFDAC1', '#E2F0CB', '#FFD3B5', '#D4A5A5', '#9ABFCB', '#D4B5EA', '#A8D8EA', '#FFF5BA', '#FFB7B2'],
  /* 2 Jewel    */['#6D2B7E', '#1B4E3A', '#8B1A1A', '#1A3A5C', '#3D2B0E', '#4A0E2D', '#1E3B1E', '#0E3B3B', '#2B0E4A', '#3B1E1E', '#0E2B4A', '#1E1E5C'],
  /* 3 Neon     */['#FF006E', '#FB5607', '#FFBE0B', '#8338EC', '#3A86FF', '#06D6A0', '#F72585', '#7209B7', '#3F37C9', '#4361EE', '#4CC9F0', '#FF4D6D'],
];
const PALETTE_META = [
  { name: 'Boutique', swatch: '#CE1483' },
  { name: 'Pastel', swatch: '#FFB3C6' },
  { name: 'Jewel', swatch: '#6D2B7E' },
  { name: 'Neon', swatch: '#FF006E' },
];

/* Sparkle positions (percent-based so they scale with any width) */
const SPARKLE_DEFS = [
  { left: '7%', top: '20%', delay: '0s', sz: '5px' },
  { left: '14%', top: '7%', delay: '0.7s', sz: '7px' },
  { left: '23%', top: '25%', delay: '1.3s', sz: '4px' },
  { left: '35%', top: '10%', delay: '0.3s', sz: '6px' },
  { left: '48%', top: '5%', delay: '1.0s', sz: '5px' },
  { left: '58%', top: '18%', delay: '0.5s', sz: '7px' },
  { left: '67%', top: '8%', delay: '1.6s', sz: '4px' },
  { left: '76%', top: '22%', delay: '0.4s', sz: '6px' },
  { left: '87%', top: '12%', delay: '1.1s', sz: '5px' },
  { left: '93%', top: '28%', delay: '0.8s', sz: '4px' },
  { left: '42%', top: '30%', delay: '1.9s', sz: '6px' },
  { left: '55%', top: '35%', delay: '0.2s', sz: '4px' },
];

/* 36 dresses closely packed on the rack */
const DRESS_X = Array.from({ length: 36 }, (_, i) => 65 + i * 20.5);

const silhouette = (x, s) => {
  switch (s % 5) {
    case 0: return `M${x - 22} 30 L${x - 30} 105 Q${x - 28} 112 ${x} 112 Q${x + 28} 112 ${x + 30} 105 L${x + 22} 30 Z`;
    case 1: return `M${x - 20} 30 L${x - 38} 100 Q${x - 36} 110 ${x} 110 Q${x + 36} 110 ${x + 38} 100 L${x + 20} 30 Z`;
    case 2: return `M${x - 22} 30 L${x - 26} 100 Q${x - 26} 110 ${x} 110 Q${x + 26} 110 ${x + 26} 100 L${x + 22} 30 Z`;
    case 3: return `M${x - 20} 30 C${x - 35} 60 ${x - 40} 80 ${x - 32} 110 Q${x - 18} 116 ${x} 116 Q${x + 22} 116 ${x + 34} 108 C${x + 38} 80 ${x + 28} 55 ${x + 20} 30 Z`;
    default: return `M${x - 22} 30 C${x - 28} 55 ${x - 18} 70 ${x - 24} 90 Q${x - 26} 110 ${x} 110 Q${x + 26} 110 ${x + 24} 90 C${x + 18} 70 ${x + 28} 55 ${x + 22} 30 Z`;
  }
};
const neckline = x => `M${x - 12} 30 Q${x} 40 ${x + 12} 30`;

/* Shared SVG — renders wood frame + 36 dresses. Accepts any color array. */
const RackSVG = ({ colors, dark = false, shiftX = 0, isResting = true }) => {
  const [hoveredDress, setHoveredDress] = useState(null);
  const gradH = dark ? 'wgHDk' : 'wgH';
  const gradLg = dark ? 'wgLgDk' : 'wgLg';
  const hn = dark ? '#C49A6C' : '#8B5E3C'; // hanger color
  return (
    <svg className="dress-rack-svg" viewBox="0 0 860 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradH} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dark ? '#A0724A' : WOOD_LIGHT} />
          <stop offset="50%" stopColor={dark ? '#7B5030' : WOOD_MID} />
          <stop offset="100%" stopColor={WOOD_DARK} />
        </linearGradient>
        <linearGradient id={gradLg} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={dark ? '#A0724A' : WOOD_LIGHT} />
          <stop offset="50%" stopColor={dark ? '#7B5030' : WOOD_MID} />
          <stop offset="100%" stopColor={WOOD_DARK} />
        </linearGradient>
      </defs>

      {/* Left leg */}
      <line x1="45" y1="22" x2="5" y2="238" stroke={`url(#${gradLg})`} strokeWidth="14" strokeLinecap="round" />
      <line x1="40" y1="30" x2="8" y2="210" stroke={WOOD_DARK} strokeWidth="1" opacity="0.25" />
      <line x1="50" y1="30" x2="14" y2="230" stroke={WOOD_LIGHT} strokeWidth="1" opacity="0.2" />
      {/* Right leg */}
      <line x1="815" y1="22" x2="855" y2="238" stroke={`url(#${gradLg})`} strokeWidth="14" strokeLinecap="round" />
      <line x1="810" y1="30" x2="850" y2="210" stroke={WOOD_DARK} strokeWidth="1" opacity="0.25" />
      <line x1="820" y1="30" x2="848" y2="230" stroke={WOOD_LIGHT} strokeWidth="1" opacity="0.2" />
      {/* Top rail */}
      <rect x="40" y="14" width="780" height="16" rx="8" fill={`url(#${gradH})`} />
      <rect x="40" y="15" width="780" height="4" rx="2" fill={dark ? '#C49A6C' : WOOD_LIGHT} opacity="0.35" />
      <line x1="40" y1="28" x2="820" y2="28" stroke={WOOD_DARK} strokeWidth="1" opacity="0.3" />
      {/* Knobs */}
      <circle cx="38" cy="22" r="9" fill={dark ? '#3A1F0A' : WOOD_KNOB} />
      <circle cx="822" cy="22" r="9" fill={dark ? '#3A1F0A' : WOOD_KNOB} />
      <circle cx="38" cy="22" r="5" fill={WOOD_MID} opacity="0.5" />
      <circle cx="822" cy="22" r="5" fill={WOOD_MID} opacity="0.5" />
      {/* Cross brace */}
      <line x1="30" y1="170" x2="830" y2="170" stroke={WOOD_MID} strokeWidth="9" strokeLinecap="round" />
      <line x1="30" y1="170" x2="830" y2="170" stroke={WOOD_LIGHT} strokeWidth="3" opacity="0.3" />

      {/* 36 Dresses */}
      {DRESS_X.map((x, i) => (
        <g key={i} className={`hanger-group hanger-group-${i}`}
           onMouseEnter={() => setHoveredDress(i)}
           onMouseLeave={() => setHoveredDress(null)}
           style={{
             cursor: 'pointer',
             transformOrigin: `${x}px 8px`,
             transform: `translateX(${shiftX * 4.5}px) scale(${hoveredDress === i ? 1.08 : 1})`,
             transition: hoveredDress === i 
                ? 'transform 0.15s cubic-bezier(0.4,0,0.2,1)' 
                : (isResting ? 'transform 0.75s cubic-bezier(0.4,0,0.2,1)' : 'transform 0.08s linear')
           }}>
          <path d={`M${x} 22 Q${x} 8 ${x + 8} 8 Q${x + 16} 8 ${x + 16} 22`}
            fill="none" stroke={hn} strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
          <line x1={x - 24} y1={28} x2={x + 24} y2={28} stroke={hn} strokeWidth="2.2" opacity="0.7" />
          <line x1={x - 24} y1={28} x2={x} y2={22} stroke={hn} strokeWidth="1.8" opacity="0.6" />
          <line x1={x + 24} y1={28} x2={x} y2={22} stroke={hn} strokeWidth="1.8" opacity="0.6" />
          <path d={silhouette(x, i)} fill={colors[i % colors.length]} 
            opacity={hoveredDress === i ? 1 : (dark ? 0.9 : 0.82)}
            style={{ transition: 'fill 0.55s cubic-bezier(0.4,0,0.2,1), opacity 0.2s' }} />
          <path d={neckline(x)} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" />
          <line x1={x} y1={35} x2={x} y2={75} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
};

/* Shared rack wrapper — handles tilt + sparkles + palette + woven BG */
const RackContainer = ({ dark = false }) => {
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const wrapRef = useRef(null);

  const onMove = useCallback((e) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (!r) return;
    const rx = ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -3.5;
    const ry = ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 5;
    setTilt({ x: rx, y: ry });
  }, []);
  const onLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  const isResting = tilt.x === 0 && tilt.y === 0;

  return (
    <div
      ref={wrapRef}
      className={`dress-rack-section${dark ? ' dress-rack-dark' : ''}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* ── Sparkles ── */}
      <div className="sparkle-field" aria-hidden="true">
        {SPARKLE_DEFS.map((s, i) => (
          <span key={i} className={`sparkle${dark ? ' sparkle-green' : ''}`}
            style={{ left: s.left, top: s.top, animationDelay: s.delay, '--sz': s.sz }} />
        ))}
      </div>

      {/* ── Palette switcher ── */}
      <div className="palette-switcher" role="group" aria-label="Choose colour palette">
        {PALETTE_META.map((p, i) => (
          <button key={i}
            className={`palette-btn${i === paletteIdx ? ' active' : ''}`}
            style={{ '--sw': p.swatch }}
            title={p.name}
            aria-pressed={i === paletteIdx}
            onClick={() => setPaletteIdx(i)}
          />
        ))}
      </div>

      {/* ── Rack with 3-D tilt ── */}
      <div className="rack-3d-wrap" style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: isResting
          ? 'transform 0.75s cubic-bezier(0.4,0,0.2,1)'
          : 'transform 0.08s linear',
      }}>
        <RackSVG colors={PALETTES[paletteIdx]} dark={dark} shiftX={tilt.y} isResting={isResting} />
      </div>
    </div>
  );
};

const DressRack = () => <RackContainer dark={false} />;
const DressRackDark = () => <RackContainer dark={true} />;

/* =================== */
/* BOUTIQUE DESIGN #2  */
/* Stitch Divider      */
/* =================== */
const StitchDivider = ({ light = false }) => (
  <div className={`stitch-divider ${light ? 'stitch-light' : ''}`} aria-hidden="true">
    <svg className="stitch-svg" viewBox="0 0 1200 24" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0,12 C150,4 300,20 450,12 C600,4 750,20 900,12 C1050,4 1150,20 1200,12"
        fill="none"
        stroke={light ? 'rgba(255,255,255,0.2)' : 'var(--border-color)'}
        strokeWidth="1.5"
        strokeDasharray="10 6"
        className="stitch-path"
      />
      {/* Needle at start */}
      <circle cx="8" cy="12" r="4" fill={light ? 'rgba(129,244,153,0.6)' : 'var(--blue-spruce)'} opacity="0.5" />
    </svg>
  </div>
);

/* =================== */
/* BOUTIQUE DESIGN #5  */
/* Safety Pin Bullet   */
/* =================== */
const SafetyPin = ({ color = 'var(--blue-spruce)' }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
    className="safety-pin-icon" aria-hidden="true">
    {/* Pin body - elongated oval */}
    <ellipse cx="12" cy="13" rx="3.5" ry="7" stroke={color} strokeWidth="1.8" fill="none" />
    {/* Pin head circle */}
    <circle cx="12" cy="5" r="2.5" stroke={color} strokeWidth="1.8" fill="none" />
    {/* Clasp line */}
    <line x1="8.5" y1="13" x2="15.5" y2="13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    {/* Tip dot */}
    <circle cx="12" cy="20.5" r="1.2" fill={color} />
  </svg>
);

/* =================== */
/* BOUTIQUE DESIGN #6  */
/* Shop Window Frame   */
/* =================== */
const ShopWindowDecor = () => (
  <div className="shop-window-decor" aria-hidden="true">
    <svg viewBox="0 0 420 340" xmlns="http://www.w3.org/2000/svg" className="shop-window-svg">
      <defs>
        {/* Soft glow filter for the whole frame */}
        <filter id="winGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        {/* Pink curtain gradient */}
        <linearGradient id="curtainL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(206,20,131,0.45)" />
          <stop offset="100%" stopColor="rgba(206,20,131,0.05)" />
        </linearGradient>
        <linearGradient id="curtainR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="rgba(206,20,131,0.45)" />
          <stop offset="100%" stopColor="rgba(206,20,131,0.05)" />
        </linearGradient>
      </defs>

      {/* Awning bar */}
      <rect x="5" y="28" width="410" height="10" rx="5" fill="rgba(21,122,110,0.55)" />
      {/* Awning stripes */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <line key={i} x1={10 + i * 66} y1="54" x2={10 + i * 66} y2="28"
          stroke={i % 2 === 0 ? 'rgba(21,122,110,0.65)' : 'rgba(206,20,131,0.5)'}
          strokeWidth="12" />
      ))}

      {/* Outer frame */}
      <rect x="10" y="60" width="400" height="270" rx="10"
        fill="none" stroke="rgba(21,122,110,0.7)" strokeWidth="4"
        filter="url(#winGlow)" />

      {/* Arch top */}
      <path d="M10,125 Q10,60 210,60 Q410,60 410,125"
        fill="none" stroke="rgba(21,122,110,0.8)" strokeWidth="4"
        filter="url(#winGlow)" />

      {/* Centre mullion — vertical */}
      <line x1="210" y1="60" x2="210" y2="330"
        stroke="rgba(21,122,110,0.55)" strokeWidth="3" />
      {/* Centre mullion — horizontal */}
      <line x1="10" y1="195" x2="410" y2="195"
        stroke="rgba(21,122,110,0.55)" strokeWidth="3" />

      {/* Curtain left — filled with gradient */}
      <path d="M10,60 Q55,95 32,148 Q14,192 44,234 Q66,262 10,295"
        fill="url(#curtainL)" stroke="rgba(206,20,131,0.6)" strokeWidth="2" />
      {/* Curtain right */}
      <path d="M410,60 Q365,95 388,148 Q406,192 376,234 Q354,262 410,295"
        fill="url(#curtainR)" stroke="rgba(206,20,131,0.6)" strokeWidth="2" />
      {/* Curtain tie-back left */}
      <circle cx="44" cy="165" r="7"
        fill="rgba(206,20,131,0.55)" stroke="rgba(206,20,131,0.8)" strokeWidth="1.5" />
      {/* Curtain tie-back right */}
      <circle cx="376" cy="165" r="7"
        fill="rgba(206,20,131,0.55)" stroke="rgba(206,20,131,0.8)" strokeWidth="1.5" />

      {/* Mannequin silhouette — head */}
      <ellipse cx="210" cy="105" rx="16" ry="20"
        fill="rgba(21,122,110,0.18)" stroke="rgba(21,122,110,0.65)" strokeWidth="2" />
      {/* Mannequin body */}
      <line x1="210" y1="125" x2="210" y2="170"
        stroke="rgba(21,122,110,0.55)" strokeWidth="3" />
      {/* Mannequin arms/shoulders */}
      <path d="M182,148 Q210,165 238,148"
        fill="rgba(21,122,110,0.15)" stroke="rgba(21,122,110,0.55)" strokeWidth="2" />
      {/* Mannequin skirt */}
      <path d="M195,170 Q180,210 174,230 L246,230 Q240,210 225,170 Z"
        fill="rgba(21,122,110,0.12)" stroke="rgba(21,122,110,0.45)" strokeWidth="1.5" />

      {/* Door at bottom centre */}
      <rect x="168" y="238" width="84" height="92" rx="6"
        fill="rgba(21,122,110,0.08)" stroke="rgba(21,122,110,0.6)" strokeWidth="2.5" />
      {/* Door arch */}
      <path d="M168,268 Q168,238 210,238 Q252,238 252,268"
        fill="none" stroke="rgba(21,122,110,0.55)" strokeWidth="2" />
      {/* Doorknob */}
      <circle cx="243" cy="283" r="5"
        fill="rgba(21,122,110,0.7)" stroke="rgba(21,122,110,0.9)" strokeWidth="1" />

      {/* Window glass shimmer lines */}
      <line x1="60" y1="70" x2="70" y2="185"
        stroke="rgba(255,255,255,0.35)" strokeWidth="6" strokeLinecap="round" />
      <line x1="255" y1="70" x2="265" y2="185"
        stroke="rgba(255,255,255,0.25)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  </div>
);

/* =================== */
/* BOUTIQUE DESIGN #7  */
/* Scissors Cut-Line   */
/* =================== */
const ScissorsCutLine = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} className="scissors-cut-wrap" aria-hidden="true">
      <motion.div
        className="scissors-icon-wrap"
        initial={{ x: -60, opacity: 0 }}
        animate={inView ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <Scissors size={22} color="var(--violet-red)" />
      </motion.div>
      <motion.div
        className="cut-line"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
      />
    </div>
  );
};

/* =================== */
/* BOUTIQUE DESIGN #8  */
/* Hanging Tag Label   */
/* =================== */
const HangingTagLabel = ({ children }) => (
  <div className="hanging-tag-wrap">
    <span className="hanging-tag-string" aria-hidden="true" />
    <span className="hanging-tag">{children}</span>
  </div>
);

/* =================== */
/* NAVBAR              */
/* =================== */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <motion.nav className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}>
      <div className="container navbar-inner">
        <a href="#" className="nav-logo">StartUp ByPooja</a>
        <ul className="nav-links">
          <li><a href="#why-we-build">Why I'm doing this</a></li>
          <li><a href="#challenges">The messy stuff</a></li>
          <li><a href="#vision">The goal</a></li>
          <li><a href="#founder">About me</a></li>
        </ul>
        <a href="#survey" className="btn btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.82rem' }}>
          Take Survey <ArrowRight size={14} />
        </a>
      </div>
    </motion.nav>
  );
};

/* ========================================= */
/* HERO RIGHT DECOR — 3 options for preview */
/* ========================================= */

/* Card dimensions (match CSS) */
const CARD_W = 234;
const CARD_H = 200;

const HeroStatsCard = ({ posStyle }) => (
  <div className="hero-stats-card" style={posStyle} aria-hidden="true">
    <div className="hero-stats-card-header">
      <span className="hero-badge-dot" />
      <span>Live Research</span>
    </div>
    <div className="hero-stats-card-metrics">
      {[
        { val: '47+', label: 'Boutiques Heard', icon: '🏪' },
        { val: '92%', label: 'Want a Solution', icon: '💚' },
        { val: '5 min', label: 'Survey Time', icon: '⏱️' },
      ].map((m, i) => (
        <div key={i} className="hero-metric-row">
          <span className="hero-metric-icon">{m.icon}</span>
          <div>
            <div className="hero-metric-val">{m.val}</div>
            <div className="hero-metric-label">{m.label}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ── Option 2: Floating Testimonial Badge ── */
const HeroTestimonialBadge = () => (
  <div className="hero-testimonial-badge" aria-hidden="true">
    <div className="hero-testimonial-avatar">P</div>
    <div className="hero-testimonial-body">
      <div className="hero-testimonial-stars">★★★★★</div>
      <p className="hero-testimonial-quote">&ldquo;Managing inventory was my biggest daily pain.&rdquo;</p>
      <div className="hero-testimonial-author">Priya K. &middot; Ethnic Wear Boutique</div>
    </div>
  </div>
);

/* ── Option 3: Floating Particles ── */
const HERO_PARTICLES = [
  { x: '63%', y: '14%', sz: 9, delay: '0s' },
  { x: '70%', y: '28%', sz: 5, delay: '0.5s' },
  { x: '79%', y: '18%', sz: 11, delay: '0.9s' },
  { x: '87%', y: '38%', sz: 6, delay: '0.2s' },
  { x: '64%', y: '52%', sz: 8, delay: '1.2s' },
  { x: '74%', y: '63%', sz: 4, delay: '0.6s' },
  { x: '84%', y: '68%', sz: 10, delay: '0.3s' },
  { x: '91%', y: '52%', sz: 5, delay: '1.5s' },
  { x: '67%', y: '78%', sz: 7, delay: '0.9s' },
  { x: '77%', y: '83%', sz: 4, delay: '0.5s' },
  { x: '89%', y: '78%', sz: 6, delay: '1.3s' },
  { x: '73%', y: '9%', sz: 5, delay: '0.7s' },
  { x: '82%', y: '7%', sz: 8, delay: '1.7s' },
  { x: '93%', y: '24%', sz: 4, delay: '0.1s' },
  { x: '61%', y: '40%', sz: 6, delay: '1.9s' },
  { x: '88%', y: '12%', sz: 7, delay: '0.4s' },
  { x: '96%', y: '60%', sz: 5, delay: '1.0s' },
  { x: '75%', y: '44%', sz: 3, delay: '1.4s' },
  /* ── additional density ── */
  { x: '66%', y: '22%', sz: 6, delay: '2.1s' },
  { x: '80%', y: '48%', sz: 8, delay: '0.8s' },
  { x: '95%', y: '38%', sz: 4, delay: '1.6s' },
  { x: '60%', y: '68%', sz: 7, delay: '2.4s' },
  { x: '71%', y: '88%', sz: 5, delay: '0.3s' },
  { x: '85%', y: '90%', sz: 9, delay: '1.8s' },
  { x: '92%', y: '82%', sz: 4, delay: '0.6s' },
  { x: '68%', y: '35%', sz: 5, delay: '2.7s' },
  { x: '78%', y: '58%', sz: 7, delay: '1.1s' },
  { x: '90%', y: '68%', sz: 3, delay: '2.0s' },
  { x: '62%', y: '58%', sz: 4, delay: '0.4s' },
  { x: '76%', y: '75%', sz: 6, delay: '2.3s' },
  { x: '97%', y: '14%', sz: 5, delay: '1.5s' },
  { x: '83%', y: '32%', sz: 3, delay: '2.6s' },
  { x: '69%', y: '5%', sz: 7, delay: '0.9s' },
  { x: '94%', y: '48%', sz: 5, delay: '2.2s' },
  { x: '72%', y: '72%', sz: 4, delay: '1.7s' },
];
const PARTICLE_COLORS = ['#157A6E', '#CE1483', '#81F499', '#F4A261', '#9B5DE5'];

const HeroParticles = () => (
  <div className="hero-particles-wrap" aria-hidden="true">
    {HERO_PARTICLES.map((p, i) => (
      <span key={i} className="hero-particle"
        style={{
          left: p.x, top: p.y,
          width: p.sz, height: p.sz,
          animationDelay: p.delay,
          background: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        }}
      />
    ))}
  </div>
);

/* =================== */
/* HERO                */
/* =================== */
const Hero = () => {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroRef = useRef(null);
  const trackingRef = useRef(false);
  const timerRef = useRef(null);
  const [cardStyle, setCardStyle] = useState({});

  const onMouseMove = useCallback((e) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    /* Right-side boundary: card left must stay ≥ 58% of hero width */
    const minL = rect.width * 0.58;
    const maxL = rect.width - CARD_W - 16;
    const minT = 16;
    const maxT = rect.height - CARD_H - 16;

    const left = Math.max(minL, Math.min(maxL, mx - CARD_W / 2));
    const top = Math.max(minT, Math.min(maxT, my - CARD_H / 2));

    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
    trackingRef.current = true;

    setCardStyle({
      left, top,
      right: 'auto',
      animation: 'none',
      transition: 'left 0.80s cubic-bezier(0.4,0,0.2,1), top 0.80s cubic-bezier(0.4,0,0.2,1)',
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    trackingRef.current = false;
    const hero = heroRef.current;
    if (!hero) { setCardStyle({}); return; }
    const rect = hero.getBoundingClientRect();
    /* Snap back to CSS default position: right 4%, top 16% */
    const homeL = rect.width * 0.96 - CARD_W;
    const homeT = rect.height * 0.16;
    setCardStyle({
      left: homeL, top: homeT,
      right: 'auto',
      animation: 'none',
      transition: 'left 0.75s cubic-bezier(0.4,0,0.2,1), top 0.75s cubic-bezier(0.4,0,0.2,1)',
    });
    /* After return animation completes, hand control back to CSS float */
    timerRef.current = setTimeout(() => {
      if (!trackingRef.current) setCardStyle({});
    }, 800);
  }, []);

  return (
    <section className="hero" ref={heroRef} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      <div className="hero-bg">
        <motion.img style={{ y: imgY }} src="/hero.png" alt="Boutique interior" />
        <div className="hero-bg-overlay" />
      </div>

      {/* ── Hero right-side decor ── */}
      <HeroStatsCard posStyle={cardStyle} />
      <HeroParticles />

      <div className="container">
        <div className="hero-grid">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="hero-badge">
              <span className="hero-badge-dot" />
              Research in Progress
            </motion.div>

            <motion.h1 variants={fadeUp} className="hero-title">
              Let's build something
              <span className="highlight">boutiques actually</span>
              want to use
            </motion.h1>

            <motion.p variants={fadeUp} className="hero-subtitle">
              I'm an engineering student talking to boutique owners about the messy, behind-the-scenes reality of running a fashion business. Before writing a single line of code, I just want to listen.
            </motion.p>

            <motion.div variants={fadeUp} className="hero-actions">
              <a href="#survey" className="btn btn-primary">
                Share your thoughts (5 mins) <ArrowRight size={18} />
              </a>
              <a href="#why-we-build" className="btn btn-outline">
                Read my story
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="hero-trust">
              <ShieldCheck size={16} className="hero-trust-icon" />
              <span>✨ No sales. No spam. Just honest conversations.</span>
            </motion.div>

            <motion.div variants={stagger} className="hero-stats">
              {[{ n: '5 min', label: 'Survey Time' }, { n: '100%', label: 'Free & Private' }, { n: '1 Goal', label: 'Help Boutiques' }].map((s, i) => (
                <motion.div variants={scaleIn} key={i} className="hero-stat">
                  <div className="hero-stat-number">{s.n}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* =================== */
/* WHY WE BUILD        */
/* =================== */
const WhyWeBuild = () => (
  <section id="why-we-build" className="section section-white">
    {/* Dress Rack Divider at the TOP — Design #1 */}
    <DressRack />

    <div className="container">
      <div className="why-grid">
        <Reveal variants={fadeLeft}>
          <div className="section-header">
            {/* Hanging Tag Label — Design #8 */}
            <HangingTagLabel>Why I'm doing this</HangingTagLabel>
            <h2 className="section-title">No software pitch. Just listening.</h2>
            <p className="section-subtitle">
              I've noticed that running a boutique isn't just about fashion—it's about juggling WhatsApp DMs, messy inventory spreadsheets, delayed suppliers, and late-night customer queries. It's exhausting.
            </p>
            <p className="section-subtitle" style={{ marginTop: '1rem' }}>
              I want to build a tool that actually takes some of that weight off your shoulders. But I refuse to guess what you need. That's why I'm starting by simply asking you.
            </p>
          </div>
        </Reveal>

        <Reveal variants={fadeRight}>
          <div className="why-visual">
            <div className="why-card-main">
              <blockquote>
                "I'm not here to sell you software. I'm here to figure out if software can actually help."
              </blockquote>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 1 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(129,244,153,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Heart size={22} color="#81F499" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>Pooja — Founder</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)' }}>Final-year Engineering Student</div>
                </div>
              </div>
            </div>
            <div className="why-floating-badge">
              <div className="why-floating-badge-icon"><Users size={18} /></div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#157A6E' }}>100+</div>
                <div style={{ fontSize: '0.75rem', color: '#7C9EB2', fontWeight: 500 }}>Boutiques to Understand</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>

    {/* Stitch Divider at the BOTTOM — Design #2 */}
    <StitchDivider />
  </section>
);

/* =================== */
/* CHALLENGES          */
/* =================== */
const challenges = [
  { icon: <MessageCircle size={20} />, title: 'Customer Inquiries', desc: 'Managing DMs, WhatsApp messages, and follow-ups' },
  { icon: <Package size={20} />, title: 'Order Tracking', desc: 'Keeping tabs on pending and delivered orders' },
  { icon: <Store size={20} />, title: 'Inventory Management', desc: 'Stock visibility across sizes, colors, and styles' },
  { icon: <BarChart2 size={20} />, title: 'Payment Tracking', desc: 'Dues, advances, and payment reminders' },
  { icon: <RefreshCw size={20} />, title: 'Supplier Coordination', desc: 'Restocks, lead times, and vendor communication' },
  { icon: <Smartphone size={20} />, title: 'Instagram & WhatsApp', desc: 'Marketing, catalogues, and broadcasts' },
  { icon: <Calendar size={20} />, title: 'Customer Follow-Ups', desc: 'Birthday wishes, new arrivals, seasonal outreach' },
  { icon: <Clock size={20} />, title: 'Time Management', desc: 'Juggling operations, creativity, and family' },
];

const Challenges = () => (
  <section id="challenges" className="section section-tinted">
    <div className="container">
      <Reveal>
        <div className="section-header center" style={{ textAlign: 'center' }}>
          {/* Hanging Tag Label — Design #8 */}
          <HangingTagLabel>The messy stuff</HangingTagLabel>
          <h2 className="section-title">What's keeping you busy?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            I have a few guesses about what's annoying, but I want to know what actually bothers you the most.
          </p>
        </div>
      </Reveal>

      <motion.div className="challenges-grid"
        initial="hidden" whileInView="visible"
        viewport={{ once: true, margin: '-60px' }} variants={stagger}>
        {challenges.map((c, i) => (
          /* Fabric Swatch Cards — Design #3 */
          <motion.div key={i} variants={fadeUp} className="challenge-card fabric-card">
            <div className="challenge-icon">{c.icon}</div>
            <div className="challenge-text">
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.3}>
        <p style={{ textAlign: 'center', marginTop: '3.5rem', fontSize: '1.2rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--blue-spruce)' }}>
          We're here to learn — not to sell.
        </p>
      </Reveal>
    </div>
    <StitchDivider />
  </section>
);

/* =================== */
/* AUDIENCE            */
/* =================== */
const audienceTypes = [
  'Boutique Owners', 'Home-Based Fashion Businesses', 'Tailoring Shops',
  'Ethnic Wear Stores', 'Kidswear Boutiques', "Women's Fashion Stores", 'Fashion Startups'
];

const Audience = () => (
  <section className="section section-white">
    <div className="container">
      <div className="audience-grid">
        <Reveal variants={fadeLeft}>
          <div className="section-header">
            <HangingTagLabel>Who I want to talk to</HangingTagLabel>
            <h2 className="section-title">If you're running a fashion brand...</h2>
            <p className="section-subtitle">...and you feel like you're constantly doing a million things at once, I'd love to hear from you.</p>
          </div>
          {/* Safety Pin list — Design #5 */}
          <ul className="audience-list" style={{ marginTop: '2rem' }}>
            {audienceTypes.map((t, i) => (
              <motion.li key={i} className="audience-item"
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                <SafetyPin color="var(--blue-spruce)" />
                {t}
              </motion.li>
            ))}
          </ul>
        </Reveal>

        <Reveal variants={fadeRight}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              { icon: <Scissors size={24} />, title: 'No generic questions', desc: 'I tried to make the survey specific to the actual realities of running a fashion brand.' },
              { icon: <Heart size={24} />, title: 'I want to hear your story', desc: "This isn't just a data-mining exercise. I genuinely want to understand your daily struggles." },
              { icon: <TrendingUp size={24} />, title: 'You decide what gets built', desc: 'Whatever pain point comes up the most is exactly what I am going to try and solve first.' },
            ].map((item, i) => (
              <motion.div key={i} className="vision-card"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="vision-card-icon">{item.icon}</div>
                <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', fontWeight: 600, marginBottom: '0.4rem' }}>{item.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
    <StitchDivider />
  </section>
);

/* =================== */
/* SHARE EXPERIENCE    */
/* =================== */
const insights = [
  { icon: <Clock size={24} />, title: "What's taking the most time?", desc: 'Understanding where hours disappear every day.' },
  { icon: <RefreshCw size={24} />, title: 'Which tasks feel repetitive?', desc: 'Finding the work that should be automated.' },
  { icon: <Zap size={24} />, title: 'What tools do you already use?', desc: 'Building on top of what already works for you.' },
  { icon: <MessageCircle size={24} />, title: 'What frustrates you most?', desc: 'Uncovering the real blockers to growth.' },
  { icon: <Star size={24} />, title: 'What would make life easier?', desc: 'Learning your dream features before writing a line of code.' },
];

const ShareExperience = () => (
  <section id="survey" className="section section-dark">
    <div className="container">
      <Reveal>
        <div className="section-header center" style={{ textAlign: 'center' }}>
          <HangingTagLabel light>Help out</HangingTagLabel>
          <h2 className="section-title section-title-white">Help me build the right thing</h2>
          <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '0 auto', lineHeight: 1.8 }}>
            I promise this isn't a scammy sales pitch. It's just a quick survey to help me understand your day-to-day.
          </p>
        </div>
      </Reveal>

      <motion.div className="insights-grid"
        initial="hidden" whileInView="visible"
        viewport={{ once: true, margin: '-60px' }} variants={stagger}
        style={{ marginBottom: '4rem' }}>
        {insights.map((item, i) => (
          <motion.div key={i} variants={fadeUp} className="insight-card">
            <div className="insight-card-icon">{item.icon}</div>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Scissors Cut-Line — Design #7 */}
      <ScissorsCutLine />

      <Reveal>
        <div className="cta-banner">
          <div className="cta-banner-content">
            <h2>Ready to Share Your Experience?</h2>
            <p>It takes less than 5 minutes. No sign-up required. Completely free and private.</p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLScXJSSkaKI1Rrn59SJ2WYg1Pk3H-xnu0FhyGtCf-ttIGd2d1w/viewform?usp=publish-editor" target="_blank" rel="noreferrer" className="btn btn-accent" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>
                Take the Survey <ArrowRight size={18} />
              </a>
              <a href="#founder" className="btn btn-ghost">Meet the Founder</a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

/* =================== */
/* VISION              */
/* =================== */
const Vision = () => (
  <section id="vision" className="section section-accent">
    <div className="container">
      <div className="vision-grid">
        <Reveal variants={fadeLeft}>
          <HangingTagLabel>The long-term goal</HangingTagLabel>
          <h2 className="section-title" style={{ marginBottom: '2rem' }}>Getting you back to the fashion</h2>
          <p className="vision-quote">
            "Honestly, you should be spending your time designing and curating, not fighting with spreadsheets and messy DMs."
          </p>
          <p className="section-subtitle" style={{ marginTop: '2rem' }}>
            My ultimate goal is to create something so simple and practical that it just runs quietly in the background, letting you focus on the creative side of your business.
          </p>
        </Reveal>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={staggerSlow} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {[
            { icon: <Scissors size={22} />, title: 'Craft-First Technology', desc: 'Tools that feel as natural as choosing fabric — simple, intuitive, and designed for fashion people.' },
            { icon: <TrendingUp size={22} />, title: 'Grow with Confidence', desc: 'From managing one boutique to scaling your brand — our tools grow with you.' },
            { icon: <ShieldCheck size={22} />, title: 'Built on Trust', desc: 'We start by listening, and every feature we build will be grounded in real boutique needs.' },
          ].map((v, i) => (
            <motion.div key={i} variants={fadeUp} className="vision-card">
              <div className="vision-card-icon">{v.icon}</div>
              <h4 style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, marginBottom: '0.4rem' }}>{v.title}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
    <StitchDivider />
  </section>
);

/* =================== */
/* FOUNDER VISUAL      */
/* =================== */
const FounderVisual = () => (
  <div className="founder-photo-wrap" style={{ background: 'linear-gradient(135deg, rgba(21,122,110,0.08) 0%, rgba(206,20,131,0.08) 50%, rgba(244,162,97,0.08) 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '3rem 2rem', borderRadius: '24px', height: '100%', minHeight: '400px', position: 'relative', overflow: 'hidden', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.4), 0 20px 40px rgba(0,0,0,0.05)' }}>
    
    {/* Grid / Noise Overlay */}
    <div style={{ position: 'absolute', inset: 0, opacity: 0.25, backgroundImage: 'radial-gradient(var(--blue-spruce) 1px, transparent 1px)', backgroundSize: '24px 24px', pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, white 90%)', pointerEvents: 'none' }} />

    {/* Floating Decorative Elements */}
    <motion.svg animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} style={{ position: 'absolute', top: '-15%', left: '-10%', opacity: 0.15 }} width="300" height="300" viewBox="0 0 300 300">
      <circle cx="150" cy="150" r="140" stroke="url(#comboGrad)" strokeWidth="2" strokeDasharray="10 15" fill="none" />
      <circle cx="150" cy="150" r="100" fill="rgba(21,122,110,0.1)" />
      <defs>
        <linearGradient id="comboGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#157A6E" />
          <stop offset="100%" stopColor="#CE1483" />
        </linearGradient>
      </defs>
    </motion.svg>
    
    <motion.div animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '15%', right: '15%', color: 'var(--coral)', opacity: 0.9, background: 'rgba(255,255,255,0.9)', padding: '1rem', borderRadius: '50%', boxShadow: '0 8px 32px rgba(244,162,97,0.3), inset 0 0 0 1px rgba(255,255,255,1)' }}>
      <MessageCircle size={28} />
    </motion.div>

    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }} style={{ position: 'absolute', bottom: '25%', left: '10%' }}>
      <Star size={16} color="#CE1483" fill="#CE1483" />
    </motion.div>
    
    <motion.div animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', top: '25%', left: '20%' }}>
      <Star size={12} color="#157A6E" fill="#157A6E" />
    </motion.div>

    {/* Typographic Quote Glassmorphic Card */}
    <div style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: '20px', padding: '2rem', boxShadow: '0 8px 32px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(255,255,255,0.8)', position: 'relative', zIndex: 1, margin: '1rem 0 2rem 0', maxWidth: '95%' }}>
      <div style={{ position: 'absolute', top: '-15px', left: '20px', color: 'rgba(206,20,131,0.2)' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
      </div>
      <blockquote style={{ fontSize: '1.45rem', fontFamily: 'var(--font-serif)', lineHeight: 1.5, textAlign: 'center', margin: 0, color: 'var(--text-main)' }}>
        Software should feel as <span style={{ color: 'var(--violet-red)', fontStyle: 'italic' }}>natural</span> as choosing the right fabric.<br/>
        <span style={{ fontWeight: 600, color: 'var(--blue-spruce)', marginTop: '0.8rem', display: 'inline-block', fontSize: '1.2rem' }}>We're all ears.</span>
      </blockquote>
    </div>

    {/* Values Mini-Badges */}
    <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      {[
        { icon: <Heart size={16}/>, title: 'Empathy', color: 'rgba(206,20,131,0.1)', iconColor: '#CE1483', border: 'rgba(206,20,131,0.2)' },
        { icon: <Scissors size={16}/>, title: 'Craft', color: 'rgba(21,122,110,0.1)', iconColor: '#157A6E', border: 'rgba(21,122,110,0.2)' },
        { icon: <ShieldCheck size={16}/>, title: 'Honesty', color: 'rgba(129,244,153,0.2)', iconColor: '#2B8A44', border: 'rgba(129,244,153,0.4)' },
        { icon: <TrendingUp size={16}/>, title: 'Growth', color: 'rgba(244,162,97,0.15)', iconColor: '#D46A1C', border: 'rgba(244,162,97,0.3)' },
      ].map((v, i) => (
        <motion.div whileHover={{ y: -3, boxShadow: `0 6px 12px ${v.color}` }} key={i} style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', border: `1px solid ${v.border}`, boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <div style={{ color: v.iconColor, display: 'flex' }}>{v.icon}</div>
          <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)' }}>{v.title}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

/* =================== */
/* FOUNDER             */
/* =================== */
const Founder = () => (
  <section id="founder" className="section section-white">
    <div className="container">
      <div className="founder-grid">
        <Reveal variants={fadeLeft}>
          <FounderVisual />
        </Reveal>

        <Reveal variants={fadeRight}>
          <div>
            <HangingTagLabel>Hey, I'm Pooja</HangingTagLabel>
            <h2 className="section-title">I'm just a student trying to build something useful</h2>
            <p className="section-subtitle" style={{ marginTop: '1rem', marginBottom: 0 }}>
              I'm in my final year of engineering. I love building things, but more importantly, I want to build things that actually matter to people. This whole project started with a simple question:
            </p>
            <div className="founder-quote-box">
              "What if technology could make running a boutique easier instead of more complicated?"
            </div>
            <p className="section-subtitle">
              That's why I'm spending time listening to boutique owners before building anything. Your experience matters — it is the foundation of everything we build.
            </p>
            <div className="founder-contact">
              <a href="mailto:poojabcc2006@gmail.com"><GmailIcon size={18} /> poojabcc2006@gmail.com</a>
              <a href="https://instagram.com/startupbypooja26" target="_blank" rel="noreferrer"><InstaIcon size={18} /> @startupbypooja26</a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
    <StitchDivider />
  </section>
);

/* =================== */
/* FAQ                 */
/* =================== */
const faqs = [
  { q: 'Is this free?', a: 'Yes, completely. This is a research initiative, not a paid service.' },
  { q: 'Are you selling anything?', a: 'Absolutely not. We are in the listening and learning phase.' },
  { q: 'How long does the survey take?', a: 'Less than five minutes. We respect your time.' },
  { q: 'Why are you collecting responses?', a: 'To understand real boutique challenges before building a product — so that we build the right thing.' },
  { q: 'Will my responses remain private?', a: 'Absolutely. Your data is never shared and only used for research purposes.' },
];

const FAQ = () => (
  <section className="section section-tinted">
    <div className="container" style={{ maxWidth: 800 }}>
      <Reveal>
        <div className="section-header center" style={{ textAlign: 'center' }}>
          <HangingTagLabel>FAQs</HangingTagLabel>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>
      </Reveal>
      <motion.div className="faq-list" initial="hidden" whileInView="visible"
        viewport={{ once: true }} variants={stagger}>
        {faqs.map((f, i) => (
          <motion.div key={i} variants={fadeUp} className="faq-item">
            <h4>{f.q}</h4>
            <p>{f.a}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

/* =================== */
/* FOOTER              */
/* =================== */
const Footer = () => (
  <footer className="footer">
    {/* Dress Rack dark variant for footer — Design #1 */}
    <DressRackDark />
    <div className="container">
      <div className="footer-top">
        <div>
          <div className="footer-logo">StartUp ByPooja</div>
          <p className="footer-desc">
            I'm a student on a mission to build something genuinely useful for fashion entrepreneurs. No assumptions, just real conversations.
          </p>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLScXJSSkaKI1Rrn59SJ2WYg1Pk3H-xnu0FhyGtCf-ttIGd2d1w/viewform?usp=publish-editor" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'inline-flex' }}>
            Take the Survey <ArrowRight size={16} />
          </a>
        </div>
        <div className="footer-contact">
          <h5>Connect with Us</h5>
          <div className="footer-contact-links">
            <a href="mailto:poojabcc2006@gmail.com" className="footer-contact-link">
              <GmailIcon size={16} /> poojabcc2006@gmail.com
            </a>
            <a href="https://instagram.com/startupbypooja26" target="_blank" rel="noreferrer" className="footer-contact-link">
              <InstaIcon size={16} /> @startupbypooja26
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} StartUp ByPooja. All rights reserved.</span>
        <span style={{ fontSize: '0.78rem', color: 'rgba(129,244,153,0.6)' }}>Built with ♥ for boutique owners</span>
      </div>
    </div>
  </footer>
);

/* =================== */
/* APP                 */
/* =================== */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyWeBuild />
      <Challenges />
      <Audience />
      <ShareExperience />
      <Vision />
      <Founder />
      <FAQ />
      <Footer />
    </>
  );
}
