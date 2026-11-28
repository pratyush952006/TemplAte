import React, { useMemo } from 'react';

const CODE_SNIPPETS = [
  { code: 'const app = express();', lang: 'js', color: 'text-amber-400' },
  { code: 'def create_app():', lang: 'py', color: 'text-cyan-400' },
  { code: 'func main() {', lang: 'go', color: 'text-teal-400' },
  { code: 'import React from "react"', lang: 'jsx', color: 'text-violet-400' },
  { code: 'SELECT * FROM users', lang: 'sql', color: 'text-emerald-400' },
  { code: '#include <iostream>', lang: 'cpp', color: 'text-rose-400' },
  { code: '@SpringBootApplication', lang: 'java', color: 'text-orange-400' },
  { code: 'FROM node:20-alpine', lang: 'docker', color: 'text-blue-400' },
  { code: 'git commit -m "init"', lang: 'bash', color: 'text-pink-400' },
  { code: 'export default function', lang: 'ts', color: 'text-indigo-400' },
  { code: 'npm install express', lang: 'bash', color: 'text-emerald-300' },
  { code: 'class User(db.Model):', lang: 'py', color: 'text-cyan-300' },
];

/**
 * Floating glassmorphic code snippet cards that drift across the viewport
 * in 3D space, creating a coding-themed ambient atmosphere.
 */
export default function FloatingCodeBlocks() {
  const blocks = useMemo(() => {
    return CODE_SNIPPETS.map((snippet, i) => {
      const top = Math.random() * 90;
      const left = Math.random() * 85;
      const duration = 18 + Math.random() * 20;
      const delay = -(Math.random() * duration);
      const size = 0.65 + Math.random() * 0.35;
      const rotateStart = -8 + Math.random() * 16;

      return {
        ...snippet,
        id: i,
        top,
        left,
        duration,
        delay,
        size,
        rotateStart,
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {blocks.map((b) => (
        <div
          key={b.id}
          className="absolute animate-code-float opacity-0"
          style={{
            top: `${b.top}%`,
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            transform: `scale(${b.size}) rotate(${b.rotateStart}deg)`,
          }}
        >
          <div className="px-3 py-1.5 rounded-lg bg-slate-900/40 backdrop-blur-sm border border-slate-700/30 shadow-lg shadow-black/20">
            <div className="flex items-center gap-2">
              <span className="text-[8px] uppercase font-bold tracking-widest text-slate-500 font-mono">
                {b.lang}
              </span>
              <span className={`text-[10px] font-mono whitespace-nowrap ${b.color}`}>
                {b.code}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
