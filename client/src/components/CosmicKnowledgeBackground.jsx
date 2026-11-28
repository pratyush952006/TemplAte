import React, { useEffect, useRef } from 'react';

/**
 * CosmicKnowledgeBackground
 * - Clean white background canvas with subtle blueprint grid matching the 3D-printer logo
 * - Celestial black holes with swirling event horizons and stars trapped/orbiting inside them
 * - At the bottom: stylized silhouette of a person using their laptop to gain knowledge
 * - Minimal, elegant, matte contrast without excessive glowing ("dont make too much glowing")
 */
export default function CosmicKnowledgeBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 2 Black Hole Centers
    const blackHoles = [
      {
        x: () => w * 0.82,
        y: () => h * 0.28,
        radius: 65,
        pullRadius: 280,
        swirlSpeed: 0.015,
      },
      {
        x: () => w * 0.16,
        y: () => h * 0.65,
        radius: 45,
        pullRadius: 200,
        swirlSpeed: -0.018,
      }
    ];

    // Stars trapped in & swirling around the black holes
    const starsCount = 140;
    const stars = [];

    for (let i = 0; i < starsCount; i++) {
      const bhIndex = i % 2;
      const angle = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 220;
      stars.push({
        bhIndex,
        angle,
        distance: dist,
        baseDist: dist,
        speed: (0.008 + Math.random() * 0.014) * (bhIndex === 0 ? 1 : -1),
        size: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.7 + 0.2,
        decayRate: 0.002 + Math.random() * 0.004
      });
    }

    // Knowledge stream particles from laptop
    const knowledgeParticles = [];
    for (let k = 0; k < 30; k++) {
      knowledgeParticles.push({
        x: 0,
        y: 0,
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.005,
        size: Math.random() * 2 + 1,
        codeChar: ['0', '1', '{', '}', '</>', 'λ', '★', '⚡'][Math.floor(Math.random() * 8)]
      });
    }

    let globalTime = 0;

    const render = () => {
      globalTime += 0.02;

      // 1. Clean crisp white canvas
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      // 2. Subtle technical grid (echoing the 3D printer logo background)
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // 3. Render Black Holes with Accretion Spirals & Stars
      blackHoles.forEach((bh, idx) => {
        const cx = bh.x();
        const cy = bh.y();

        // Gravitational lensing outer rings (subtle, non-glowing)
        for (let ring = 3; ring >= 1; ring--) {
          ctx.beginPath();
          ctx.arc(cx, cy, bh.radius + ring * 24, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(15, 23, 42, ${0.035 * (4 - ring)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Swirling accretion spiral lines
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(globalTime * bh.swirlSpeed * 8);
        for (let arm = 0; arm < 4; arm++) {
          ctx.beginPath();
          ctx.rotate((Math.PI * 2) / 4);
          for (let r = bh.radius * 0.9; r < bh.pullRadius; r += 4) {
            const theta = r * 0.04;
            const px = Math.cos(theta) * r;
            const py = Math.sin(theta) * r;
            if (r === bh.radius * 0.9) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = `rgba(30, 41, 59, 0.12)`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.restore();

        // Event Horizon: Deep pure black vortex sphere
        const horizonGrad = ctx.createRadialGradient(cx, cy, bh.radius * 0.2, cx, cy, bh.radius);
        horizonGrad.addColorStop(0, '#000000');
        horizonGrad.addColorStop(0.85, '#05070c');
        horizonGrad.addColorStop(1, 'rgba(15, 23, 42, 0.9)');

        ctx.beginPath();
        ctx.arc(cx, cy, bh.radius, 0, Math.PI * 2);
        ctx.fillStyle = horizonGrad;
        ctx.fill();

        // Photonic ring edge (crisp thin border, not over-glowing)
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // 4. Orbiting Stars swirling into and around the black holes
      stars.forEach((s) => {
        const bh = blackHoles[s.bhIndex];
        const cx = bh.x();
        const cy = bh.y();

        s.angle += s.speed;
        // Slow gravitational spiral inward, reset when reaching horizon
        s.distance -= 0.12;
        if (s.distance < bh.radius * 0.4) {
          s.distance = bh.pullRadius * (0.7 + Math.random() * 0.3);
        }

        const sx = cx + Math.cos(s.angle) * s.distance;
        const sy = cy + Math.sin(s.angle) * s.distance * 0.65; // oblique perspective

        // Draw star
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        // Inside event horizon stars look silver/white; outside they are dark obsidian or silver
        const isInsideHorizon = s.distance <= bh.radius;
        if (isInsideHorizon) {
          ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(30, 41, 59, ${s.alpha * 0.75})`;
        }
        ctx.fill();

        // Subtle 4-point twinkle for larger stars
        if (s.size > 1.8) {
          ctx.strokeStyle = isInsideHorizon ? 'rgba(255, 255, 255, 0.4)' : 'rgba(15, 23, 42, 0.25)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(sx - 3, sy);
          ctx.lineTo(sx + 3, sy);
          ctx.moveTo(sx, sy - 3);
          ctx.lineTo(sx, sy + 3);
          ctx.stroke();
        }
      });

      // 5. AT THE END / BOTTOM: Person using laptop to gain knowledge
      const personX = Math.min(w * 0.88, w - 120);
      const personY = h - 25;

      // Knowledge stream rising upwards towards the black hole & cosmos
      const targetBh = blackHoles[0];
      const targetX = targetBh.x();
      const targetY = targetBh.y() + targetBh.radius;

      knowledgeParticles.forEach((kp) => {
        kp.progress += kp.speed;
        if (kp.progress > 1) kp.progress = 0;

        // Curved trajectory from laptop screen to cosmic black hole
        const t = kp.progress;
        const startX = personX - 22;
        const startY = personY - 48;
        const ctrlX = (startX + targetX) / 2 + Math.sin(globalTime + t * 4) * 40;
        const ctrlY = (startY + targetY) / 2;

        const bx = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * targetX;
        const by = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * targetY;

        ctx.fillStyle = `rgba(30, 41, 59, ${(1 - t) * 0.65})`;
        ctx.font = `${8 + Math.floor(t * 3)}px monospace`;
        ctx.fillText(kp.codeChar, bx, by);
      });

      // Draw stylized clean silhouette of person with laptop
      ctx.save();
      ctx.translate(personX, personY);

      // Desk / surface line
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-60, 0);
      ctx.lineTo(40, 0);
      ctx.stroke();

      // Person sitting on stool/chair
      ctx.fillStyle = '#0f172a';

      // Head
      ctx.beginPath();
      ctx.arc(8, -80, 11, 0, Math.PI * 2);
      ctx.fill();

      // Torso leaning forward attentively
      ctx.beginPath();
      ctx.moveTo(8, -69);
      ctx.lineTo(-4, -40);
      ctx.lineTo(8, -25);
      ctx.lineTo(16, -25);
      ctx.lineTo(18, -65);
      ctx.closePath();
      ctx.fill();

      // Arms reaching toward keyboard
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(10, -56);
      ctx.lineTo(-12, -45);
      ctx.lineTo(-24, -36);
      ctx.stroke();

      // Stool & legs
      ctx.beginPath();
      ctx.moveTo(10, -25);
      ctx.lineTo(16, 0);
      ctx.moveTo(0, -25);
      ctx.lineTo(-6, 0);
      ctx.stroke();

      // Laptop base & opened screen
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      // base
      ctx.moveTo(-38, -35);
      ctx.lineTo(-18, -35);
      // open screen tilted back
      ctx.lineTo(-32, -54);
      ctx.stroke();

      // Gentle screen light (subtle, non-blinding)
      ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
      ctx.beginPath();
      ctx.moveTo(-28, -50);
      ctx.lineTo(personX > w - 100 ? 5 : 2, -75);
      ctx.lineTo(personX > w - 100 ? 5 : 2, -40);
      ctx.closePath();
      ctx.fill();

      // Floating label: "Gain Knowledge" badge
      ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.font = '600 9px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('⚡ GAIN KNOWLEDGE', -48, -66);

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
}
