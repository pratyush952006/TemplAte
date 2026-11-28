import React, { useState, useEffect } from 'react';
import { Zap, Settings, Rocket } from 'lucide-react';

/**
 * SplashScreen — cinematic motion intro that plays once on first load.
 * Sequence:
 *   0–400ms   : black hold
 *   400–900ms : logo image scale-in + fade
 *   900–1300ms: brand text slides up
 *   1300–1700ms: tagline fades in
 *   1700–2100ms: feature pills pop in (staggered)
 *   2100–2800ms: hold on full splash
 *   2800–3400ms: whole screen fades out upward → main app revealed
 */
export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);
  // phase 0: hidden, 1: logo in, 2: text in, 3: tagline, 4: pills, 5: exit

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 350),   // logo appears
      setTimeout(() => setPhase(2), 850),   // brand text
      setTimeout(() => setPhase(3), 1250),  // tagline
      setTimeout(() => setPhase(4), 1650),  // pills
      setTimeout(() => setPhase(5), 2900),  // exit animation starts
      setTimeout(() => onComplete(), 3600), // unmount
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const pills = [
    { icon: <Zap className="w-3.5 h-3.5" />, label: 'Any Language' },
    { icon: <Settings className="w-3.5 h-3.5" />, label: 'Fully Customizable' },
    { icon: <Rocket className="w-3.5 h-3.5" />, label: 'Ready to Use' },
  ];

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-white"
      style={{
        background: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f1f5f9 100%)',
        transition: phase === 5 ? 'opacity 0.6s ease, transform 0.6s ease' : 'none',
        opacity: phase === 5 ? 0 : 1,
        transform: phase === 5 ? 'translateY(-40px) scale(1.04)' : 'none',
        pointerEvents: phase === 5 ? 'none' : 'all',
      }}
    >
      {/* Subtle dark particle dots */}
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-slate-400/40 rounded-full"
          style={{
            top: `${10 + Math.sin(i * 0.8) * 35 + 50}%`,
            left: `${10 + Math.cos(i * 0.6) * 40 + 50}%`,
            opacity: phase >= 1 ? 0.3 + (i % 3) * 0.15 : 0,
            transform: phase >= 1 ? 'scale(1)' : 'scale(0)',
            transition: `all 0.6s ease ${i * 80}ms`,
          }}
        />
      ))}

      {/* Main content column */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 select-none">

        {/* === LOGO IMAGE === */}
        <div
          style={{
            opacity: phase >= 1 ? 1 : 0,
            transform: phase >= 1 ? 'scale(1) translateY(0px)' : 'scale(0.6) translateY(30px)',
            transition: 'opacity 0.55s cubic-bezier(0.2,0.8,0.2,1), transform 0.55s cubic-bezier(0.2,0.8,0.2,1)',
          }}
          className="mb-2"
        >
          <img
            src="/logo.png"
            alt="templAte"
            className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[400px] object-contain rounded-2xl shadow-xl border border-slate-200/80 bg-white p-3"
            draggable={false}
          />
        </div>

        {/* === TAGLINE BAR (Generate • Customize • Build) === */}
        <div
          style={{
            opacity: phase >= 3 ? 1 : 0,
            transform: phase >= 3 ? 'translateY(0px)' : 'translateY(12px)',
            transition: 'opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s',
          }}
          className="flex items-center gap-3 text-lg sm:text-2xl text-slate-800 tracking-wider font-heading mt-3 uppercase"
        >
          <span>Generate</span>
          <span className="text-slate-400">•</span>
          <span>Customize</span>
          <span className="text-slate-400">•</span>
          <span>Build</span>
        </div>

        {/* === FEATURE PILLS === */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mt-6"
          style={{
            opacity: phase >= 4 ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        >
          {pills.map((pill, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-white text-slate-800 text-xs font-medium shadow-xs"
              style={{
                opacity: phase >= 4 ? 1 : 0,
                transform: phase >= 4 ? 'translateY(0px) scale(1)' : 'translateY(16px) scale(0.85)',
                transition: `opacity 0.4s ease ${i * 120}ms, transform 0.4s cubic-bezier(0.2,0.8,0.2,1) ${i * 120}ms`,
              }}
            >
              <span className="text-slate-500">{pill.icon}</span>
              <span>{pill.label}</span>
            </div>
          ))}
        </div>

        {/* === LOADING BAR === */}
        <div
          className="mt-8 w-48 h-[2px] rounded-full bg-slate-200 overflow-hidden"
          style={{
            opacity: phase >= 2 && phase < 5 ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          <div
            className="h-full rounded-full bg-slate-900"
            style={{
              width: phase === 2 ? '30%' : phase === 3 ? '60%' : phase >= 4 ? '100%' : '0%',
              transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        </div>

        {/* === ENTER label === */}
        <p
          className="mt-3 text-[10px] font-mono tracking-widest text-slate-500 uppercase"
          style={{
            opacity: phase >= 4 ? 0.7 : 0,
            transition: 'opacity 0.4s ease 0.4s',
          }}
        >
          Initializing Engine...
        </p>
      </div>
    </div>
  );
}
