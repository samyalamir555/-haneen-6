import type { CSSProperties, ReactNode } from 'react'

type ShapeProps = {
  className: string
  delay?: string
  tilt?: string
  children: ReactNode
}

function Shape({ className, delay = '0s', tilt = '0deg', children }: ShapeProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="origin-center scale-[0.68] opacity-70 md:scale-100 md:opacity-80">
        <div className="bg-float" style={{ '--bg-delay': delay, '--bg-tilt': tilt } as CSSProperties}>
          {children}
        </div>
      </div>
    </div>
  )
}

/* ---------- objects ---------- */

function StylusPen() {
  return (
    <svg viewBox="0 0 72 140" className="h-[132px] w-[68px] -rotate-[38deg]" fill="none">
      <defs>
        <linearGradient id="shPenCap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#241356" />
          <stop offset="0.42" stopColor="#c9a9ff" />
          <stop offset="0.62" stopColor="#8d5cff" />
          <stop offset="1" stopColor="#170e3a" />
        </linearGradient>
        <linearGradient id="shPenBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1b1140" />
          <stop offset="0.24" stopColor="#5b3ec9" />
          <stop offset="0.46" stopColor="#f3ecff" />
          <stop offset="0.62" stopColor="#b79cff" />
          <stop offset="0.84" stopColor="#6c46e0" />
          <stop offset="1" stopColor="#150c33" />
        </linearGradient>
        <linearGradient id="shPenCone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0d2550" />
          <stop offset="0.4" stopColor="#63e4ff" />
          <stop offset="0.66" stopColor="#d9f8ff" />
          <stop offset="1" stopColor="#1c4f8f" />
        </linearGradient>
      </defs>
      <ellipse cx="36" cy="132" rx="20" ry="5" fill="#63e4ff" opacity="0.18" />
      <rect x="18" y="6" width="36" height="20" rx="10" fill="url(#shPenCap)" />
      <rect x="15" y="24" width="42" height="60" rx="7" fill="url(#shPenBody)" />
      <rect x="15" y="34" width="42" height="3.2" fill="#f6f0ff" opacity="0.4" />
      <rect x="15" y="68" width="42" height="3.2" fill="#0a0520" opacity="0.35" />
      <path d="M15 83 H57 L36 124 Z" fill="url(#shPenCone)" />
      <path d="M31 116 L36 134 L41 116 Z" fill="#f1ecff" />
      <path d="M36 126 V134" stroke="#0a0520" strokeWidth="1.2" opacity="0.5" />
    </svg>
  )
}

function LightBulb() {
  return (
    <svg viewBox="0 0 84 122" className="h-[104px] w-[72px]" fill="none">
      <defs>
        <radialGradient id="shBulbGlass" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.2" stopColor="#d9f8ff" />
          <stop offset="0.5" stopColor="#63e4ff" />
          <stop offset="0.82" stopColor="#2e7fc7" />
          <stop offset="1" stopColor="#132a63" />
        </radialGradient>
        <linearGradient id="shBulbMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#241356" />
          <stop offset="0.45" stopColor="#b79cff" />
          <stop offset="1" stopColor="#170e3a" />
        </linearGradient>
      </defs>
      <circle cx="42" cy="46" r="36" fill="#63e4ff" opacity="0.16" />
      <circle cx="42" cy="44" r="29" fill="url(#shBulbGlass)" opacity="0.9" />
      <ellipse cx="32" cy="32" rx="6.5" ry="10" transform="rotate(-24 32 32)" fill="#ffffff" opacity="0.6" />
      <path d="M33 47 C36 39 48 39 51 47" stroke="#fff2c2" strokeWidth="2.2" strokeLinecap="round" opacity="0.95" />
      <rect x="38" y="62" width="8" height="10" fill="#8d5cff" opacity="0.55" />
      <rect x="32" y="72" width="20" height="9" rx="3" fill="url(#shBulbMetal)" />
      <rect x="31" y="81" width="22" height="7" rx="3.5" fill="url(#shBulbMetal)" opacity="0.85" />
      <rect x="33" y="88" width="18" height="7" rx="3.5" fill="url(#shBulbMetal)" opacity="0.7" />
      <rect x="37" y="95" width="10" height="7" rx="3.5" fill="#1b1140" />
    </svg>
  )
}

function Prism() {
  return (
    <svg viewBox="0 0 100 96" className="h-[82px] w-[88px]" fill="none">
      <defs>
        <linearGradient id="shGemTL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6efff" />
          <stop offset="1" stopColor="#b79cff" />
        </linearGradient>
        <linearGradient id="shGemTR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6fbff" />
          <stop offset="0.55" stopColor="#63e4ff" />
          <stop offset="1" stopColor="#3f79dd" />
        </linearGradient>
        <linearGradient id="shGemBL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b4df0" />
          <stop offset="1" stopColor="#1b1140" />
        </linearGradient>
        <linearGradient id="shGemBR" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a965ff" />
          <stop offset="1" stopColor="#2a1364" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="90" rx="26" ry="5" fill="#63e4ff" opacity="0.18" />
      <path d="M50 4 L8 44 H50 Z" fill="url(#shGemTL)" />
      <path d="M50 4 L92 44 H50 Z" fill="url(#shGemTR)" />
      <path d="M8 44 H50 L50 88 Z" fill="url(#shGemBL)" />
      <path d="M92 44 H50 L50 88 Z" fill="url(#shGemBR)" />
      <path d="M50 4 V44" stroke="#ffffff" strokeWidth="1" opacity="0.35" />
      <path d="M8 44 H92" stroke="#ffffff" strokeWidth="1" opacity="0.28" />
    </svg>
  )
}

function PictureFrame() {
  return (
    <div style={{ perspective: '640px' }}>
      <div
        className="h-[58px] w-[82px] rounded-[10px] p-[7px]"
        style={{
          transform: 'rotateX(8deg) rotateY(-24deg) rotateZ(-6deg)',
          background: 'linear-gradient(135deg,#f2e9ff 0%,#8d5cff 46%,#2a1364 100%)',
          boxShadow:
            '5px 7px 0 0 rgba(43,21,99,0.85), 16px 20px 26px -10px rgba(130,83,255,0.7)',
        }}
      >
        <div
          className="h-full w-full rounded-[6px]"
          style={{
            background:
              'radial-gradient(circle at 28% 26%, #63e4ff 0, transparent 52%), radial-gradient(circle at 76% 72%, #ff7ad9 0, transparent 52%), linear-gradient(160deg,#1b1140,#0a0520)',
            boxShadow: 'inset 0 0 8px rgba(5,3,12,0.8)',
          }}
        />
      </div>
    </div>
  )
}

function DesignScreen() {
  return (
    <div style={{ perspective: '700px' }}>
      <div
        className="relative h-[58px] w-[86px] rounded-[9px] p-[5px]"
        style={{
          transform: 'rotateY(22deg) rotateX(-6deg)',
          background: 'linear-gradient(150deg,#d9f8ff 0%,#63e4ff 32%,#8253ff 78%,#2a1364 100%)',
          boxShadow:
            '-5px 7px 0 0 rgba(23,14,58,0.9), -16px 20px 26px -10px rgba(99,228,255,0.55)',
        }}
      >
        <div
          className="relative h-full w-full overflow-hidden rounded-[5px]"
          style={{ background: 'linear-gradient(160deg,#0d0720,#150d2e)' }}
        >
          <span className="absolute left-[7px] top-[7px] size-[13px] rounded-full bg-[linear-gradient(140deg,#63e4ff,#8253ff)]" />
          <span className="absolute left-[25px] top-[9px] h-[3px] w-[34px] rounded-full bg-foreground/60" />
          <span className="absolute left-[25px] top-[16px] h-[3px] w-[22px] rounded-full bg-aqua/60" />
          <span className="absolute inset-x-[7px] bottom-[7px] h-[12px] rounded-[3px] bg-[linear-gradient(90deg,rgba(130,83,255,0.75),rgba(99,228,255,0.45))]" />
        </div>
      </div>
      <div
        className="mx-auto mt-[3px] h-[7px] w-[26px] rounded-b-[5px]"
        style={{ background: 'linear-gradient(180deg,#b79cff,#3a2480)' }}
      />
    </div>
  )
}

function ColorWheel() {
  return (
    <div className="relative size-[82px]">
      <div className="bg-spin absolute inset-0 rounded-full" style={{ filter: 'drop-shadow(0 12px 22px rgba(99,228,255,0.45))' }}>
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 210deg,#63e4ff,#7c86ff,#a965ff,#ff7ad9,#ffd166,#63e4ff)',
            boxShadow: 'inset 0 0 18px rgba(5,3,12,0.7), inset 6px 8px 14px rgba(255,255,255,0.25)',
          }}
        />
        <div
          className="absolute inset-[30%] rounded-full"
          style={{
            background: 'radial-gradient(circle at 36% 30%, #2a1a54, #07040f)',
            boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.18)',
          }}
        />
      </div>
    </div>
  )
}

function SwatchFan() {
  const cards = [
    { rot: -19, background: 'linear-gradient(180deg,#d9f8ff,#63e4ff 55%,#2c6fc4)' },
    { rot: 0, background: 'linear-gradient(180deg,#f2e9ff,#8d5cff 58%,#3a2480)' },
    { rot: 19, background: 'linear-gradient(180deg,#ffe6fb,#ff7ad9 58%,#8e3a7d)' },
  ]

  return (
    <div className="relative h-[86px] w-[96px]">
      {cards.map((card, index) => (
        <div
          key={card.rot}
          className="absolute bottom-[6px] left-1/2 h-[80px] w-[30px] origin-bottom -translate-x-1/2 rounded-[10px]"
          style={{
            transform: `translateX(-50%) rotate(${card.rot}deg)`,
            background: card.background,
            boxShadow:
              'inset 0 0 6px rgba(5,3,12,0.45), inset 3px 4px 8px rgba(255,255,255,0.35), 6px 8px 16px -6px rgba(130,83,255,0.75)',
            zIndex: index,
          }}
        >
          <span className="absolute bottom-[7px] left-1/2 size-[6px] -translate-x-1/2 rounded-full bg-background/70" />
        </div>
      ))}
    </div>
  )
}

function PaperPlane() {
  return (
    <svg viewBox="0 0 98 82" className="h-[74px] w-[88px]" fill="none">
      <defs>
        <linearGradient id="shPlaneWing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4feff" />
          <stop offset="0.45" stopColor="#63e4ff" />
          <stop offset="1" stopColor="#3f79dd" />
        </linearGradient>
        <linearGradient id="shPlaneFold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8d5cff" />
          <stop offset="0.6" stopColor="#5b3ec9" />
          <stop offset="1" stopColor="#1b1140" />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="76" rx="26" ry="5" fill="#63e4ff" opacity="0.16" />
      <path d="M94 6 L6 34 L32 46 Z" fill="url(#shPlaneWing)" />
      <path d="M94 6 L32 46 L46 74 Z" fill="url(#shPlaneFold)" />
      <path d="M94 6 L46 74 L52 48 Z" fill="#2a1364" opacity="0.55" />
      <path d="M94 6 L32 46" stroke="#ffffff" strokeWidth="1" opacity="0.45" />
    </svg>
  )
}

function Envelope() {
  return (
    <svg viewBox="0 0 104 82" className="h-[62px] w-[88px]" fill="none">
      <defs>
        <linearGradient id="shEnvBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b07dff" />
          <stop offset="0.5" stopColor="#6a44dd" />
          <stop offset="1" stopColor="#22124f" />
        </linearGradient>
        <linearGradient id="shEnvFlap" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor="#c9a9ff" />
          <stop offset="1" stopColor="#7b52e8" />
        </linearGradient>
        <linearGradient id="shEnvCard" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6fbff" />
          <stop offset="1" stopColor="#8fd8f5" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="76" rx="34" ry="5" fill="#8253ff" opacity="0.22" />
      <rect x="18" y="6" width="68" height="34" rx="6" fill="url(#shEnvCard)" opacity="0.75" />
      <rect x="26" y="14" width="34" height="3" rx="1.5" fill="#5b3ec9" opacity="0.5" />
      <rect x="6" y="18" width="92" height="54" rx="9" fill="url(#shEnvBody)" />
      <path d="M15 22 H89 L52 50 Z" fill="url(#shEnvFlap)" />
      <path d="M6 68 L38 44 L52 54 L66 44 L98 68 Z" fill="#0f0a26" opacity="0.32" />
      <rect x="6" y="18" width="92" height="54" rx="9" stroke="#f2e9ff" strokeWidth="1" opacity="0.4" />
      <circle cx="52" cy="52" r="5" fill="#63e4ff" opacity="0.9" />
    </svg>
  )
}

function Sparkle() {
  return (
    <svg viewBox="0 0 64 64" className="h-[54px] w-[54px]" fill="none">
      <defs>
        <linearGradient id="shSparkle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4feff" />
          <stop offset="0.5" stopColor="#63e4ff" />
          <stop offset="1" stopColor="#8253ff" />
        </linearGradient>
      </defs>
      <path d="M32 3 L40 24 L61 32 L40 40 L32 61 L24 40 L3 32 L24 24 Z" fill="url(#shSparkle)" opacity="0.9" />
      <path d="M32 3 L40 24 L32 32 Z" fill="#ffffff" opacity="0.45" />
      <circle cx="32" cy="32" r="16" fill="#63e4ff" opacity="0.14" />
    </svg>
  )
}

/* ---------- per-section compositions ---------- */

export function AboutShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Shape className="left-4 top-3 md:left-12 md:top-6" delay="-2s" tilt="-2deg">
        <StylusPen />
      </Shape>
      <Shape className="right-4 top-4 md:right-16 md:top-5" delay="-7s" tilt="3deg">
        <Prism />
      </Shape>
      <Shape className="bottom-3 left-4 md:bottom-5 md:left-24" delay="-11s" tilt="2deg">
        <LightBulb />
      </Shape>
    </div>
  )
}

export function WorkShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Shape className="left-4 top-4 md:left-16 md:top-8" delay="-4s" tilt="-3deg">
        <PictureFrame />
      </Shape>
      <Shape className="right-3 top-4 md:right-14 md:top-6" delay="-9s" tilt="2deg">
        <DesignScreen />
      </Shape>
    </div>
  )
}

export function ToolkitShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Shape className="left-4 top-3 md:left-14 md:top-5" delay="-3s" tilt="-2deg">
        <ColorWheel />
      </Shape>
      <Shape className="right-4 top-3 md:right-16 md:top-6" delay="-8s" tilt="3deg">
        <SwatchFan />
      </Shape>
    </div>
  )
}

export function ContactShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Shape className="left-4 top-4 md:left-16 md:top-8" delay="-5s" tilt="-3deg">
        <PaperPlane />
      </Shape>
      <Shape className="right-3 top-4 md:right-14 md:top-8" delay="-10s" tilt="2deg">
        <Envelope />
      </Shape>
      <Shape className="bottom-2 left-6 md:bottom-4 md:left-32" delay="-13s" tilt="4deg">
        <Sparkle />
      </Shape>
    </div>
  )
}
