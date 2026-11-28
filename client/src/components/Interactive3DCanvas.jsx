import React, { useEffect, useRef } from 'react';

/**
 * Interactive 3D Canvas Background
 * Renders floating 3D geometric nodes and glowing lines reacting to mouse coordinates
 */
export default function Interactive3DCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates with easing
    let mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Generate 3D nodes
    const nodeCount = 42;
    const nodes = [];
    const colors = [
      'rgba(161, 161, 170, 0.45)', // zinc-400
      'rgba(113, 113, 122, 0.45)', // zinc-500
      'rgba(212, 212, 216, 0.35)', // zinc-300
      'rgba(82, 82, 91, 0.5)'      // zinc-600
    ];

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * 1200,
        y: (Math.random() - 0.5) * 800,
        z: Math.random() * 800 - 400,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.5,
        color: colors[i % colors.length],
        size: Math.random() * 2.5 + 1.5
      });
    }

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      // Ease mouse
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Target rotation based on mouse
      const targetAngleY = ((mouse.x - width / 2) / width) * 0.35;
      const targetAngleX = -((mouse.y - height / 2) / height) * 0.35;
      angleY += (targetAngleY - angleY) * 0.03;
      angleX += (targetAngleX - angleX) * 0.03;

      ctx.clearRect(0, 0, width, height);

      const fov = 500;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = [];

      // Update & project 3D coordinates
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Animate drift
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;

        if (n.x < -600 || n.x > 600) n.vx *= -1;
        if (n.y < -400 || n.y > 400) n.vy *= -1;
        if (n.z < -400 || n.z > 400) n.vz *= -1;

        // Rotate Y
        let x1 = n.x * cosY - n.z * sinY;
        let z1 = n.z * cosY + n.x * sinY;

        // Rotate X
        let y2 = n.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + n.y * sinX;

        // Camera offset
        let zCamera = z2 + 700;
        if (zCamera <= 10) continue;

        let scale = fov / zCamera;
        let screenX = x1 * scale + width / 2;
        let screenY = y2 * scale + height / 2;

        projected.push({
          x: screenX,
          y: screenY,
          scale,
          color: n.color,
          size: n.size * scale
        });
      }

      // Draw connecting lines between close 3D nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.14;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(161, 161, 170, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw floating nodes with glow
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, Math.max(1, p.size), 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
}
