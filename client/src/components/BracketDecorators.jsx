import React, { useMemo } from 'react';

const BRACKETS = [
  { symbol: '{', color: 'text-emerald-500/20' },
  { symbol: '}', color: 'text-emerald-500/20' },
  { symbol: '<', color: 'text-cyan-500/20' },
  { symbol: '/>', color: 'text-cyan-500/20' },
  { symbol: '(', color: 'text-violet-500/20' },
  { symbol: ')', color: 'text-violet-500/20' },
  { symbol: '=>', color: 'text-amber-500/15' },
  { symbol: '[]', color: 'text-rose-500/15' },
  { symbol: '::', color: 'text-indigo-500/15' },
  { symbol: '&&', color: 'text-teal-500/15' },
  { symbol: '!=', color: 'text-pink-500/15' },
  { symbol: '/**/', color: 'text-slate-500/10' },
];

/**
 * Large floating bracket/operator symbols that drift as decorative
 * elements, reinforcing the coding theme throughout the page.
 */
export default function BracketDecorators() {
  const items = useMemo(() => {
    return BRACKETS.map((b, i) => ({
      ...b,
      id: i,
      top: 5 + Math.random() * 85,
      left: 2 + Math.random() * 90,
      size: 40 + Math.random() * 60,
      duration: 20 + Math.random() * 25,
      delay: -(Math.random() * 20),
      rotate: -20 + Math.random() * 40,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {items.map((b) => (
        <div
          key={b.id}
          className="absolute animate-bracket-drift"
          style={{
            top: `${b.top}%`,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        >
          <span
            className={`font-mono font-black select-none ${b.color}`}
            style={{
              fontSize: `${b.size}px`,
              transform: `rotate(${b.rotate}deg)`,
              display: 'block',
            }}
          >
            {b.symbol}
          </span>
        </div>
      ))}
    </div>
  );
}
