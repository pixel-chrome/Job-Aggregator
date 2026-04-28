import { motion } from 'motion/react';

export function GridBackground() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none" style={{ background: '#0A0A0B' }} />

      {/* Permanent 1px architectural grid */}
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      <div
        className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
        }}
      />

      {/* Huge Type anchor */}
      <div
        className="fixed pointer-events-none select-none z-[2]"
        style={{
          bottom: '-60px',
          left: '-30px',
          fontSize: '22rem',
          fontWeight: 900,
          letterSpacing: '-0.06em',
          lineHeight: '0.82',
          color: 'rgba(255,255,255,0.025)',
          textTransform: 'uppercase',
        }}
      >
        NEXUS
      </div>
      <div
        className="fixed pointer-events-none select-none z-[2]"
        style={{
          top: '40px', right: '32px',
          fontSize: '0.62rem', fontWeight: 800,
          letterSpacing: '0.32em', color: 'rgba(255,255,255,0.22)',
          writingMode: 'vertical-rl',
        }}
      >
        INFRASTRUCTURE · 2026 · VOL. 01
      </div>

      {/* Blue electric ambient — center */}
      <motion.div
        className="fixed pointer-events-none z-[2]"
        style={{
          top: '50%', left: '50%',
          width: '720px', height: '720px',
          background: 'radial-gradient(circle, rgba(88,166,255,0.10) 0%, transparent 60%)',
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(40px)',
        }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Chromatic aberration edges */}
      <div
        className="fixed inset-0 pointer-events-none z-[999]"
        style={{
          boxShadow: 'inset 6px 0 50px -12px rgba(255,50,80,0.12), inset -6px 0 50px -12px rgba(50,180,255,0.12)',
        }}
      />

      {/* Film grain */}
      <div
        className="fixed inset-0 pointer-events-none z-[998] opacity-[0.09] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='3'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`,
          backgroundSize: '160px 160px',
        }}
      />

      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none z-[3]"
        style={{
          background: 'radial-gradient(ellipse 100% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </>
  );
}
