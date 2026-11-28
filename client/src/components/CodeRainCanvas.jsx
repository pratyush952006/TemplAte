import React, { useEffect, useRef } from 'react';

/**
 * Pure Black Monochrome Code Rain Animation
 * Subtle falling coding symbols in shades of obsidian/charcoal/silver on #000000.
 */
export default function CodeRainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const charSets = '{ } [ ] ( ) < > / ; : = + * & | ! ? . # @ _ ~ ^ => != === && || :: -> .. fn let var const def class import return async await for while if else int void main struct enum use mod pub'.split(' ');

    const fontSize = 13;
    const columns = Math.floor(w / fontSize);
    const drops = new Array(columns).fill(0).map(() => Math.random() * -100);
    const speeds = new Array(columns).fill(0).map(() => 0.25 + Math.random() * 0.6);
    const shades = [
      [113, 113, 122], // zinc-500
      [161, 161, 170], // zinc-400
      [82, 82, 91],    // zinc-600
      [212, 212, 216], // zinc-300
    ];
    const colColors = new Array(columns).fill(0).map(() => shades[Math.floor(Math.random() * shades.length)]);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < columns; i++) {
        const ch = charSets[Math.floor(Math.random() * charSets.length)];
        const [r, g, b] = colColors[i];
        const alpha = 0.1 + Math.random() * 0.15;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);

        drops[i] += speeds[i];

        if (drops[i] * fontSize > h && Math.random() > 0.975) {
          drops[i] = 0;
          colColors[i] = shades[Math.floor(Math.random() * shades.length)];
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-45"
    />
  );
}
