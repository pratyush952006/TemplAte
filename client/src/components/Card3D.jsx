import React, { useState, useRef } from 'react';

/**
 * 3D Tilt Card with dynamic lighting and perspective depth
 */
export default function Card3D({
  children,
  className = '',
  glowColor = 'rgba(16, 185, 129, 0.25)',
  intensity = 15,
  onClick
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -intensity;
    const rotateY = ((x - centerX) / centerX) * intensity;

    setCoords({ x: rotateY, y: rotateX, glareX: (x / rect.width) * 100, glareY: (y / rect.height) * 100, active: true });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0, active: false });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`perspective-1000 transition-transform duration-200 cursor-pointer ${className}`}
      style={{
        transformStyle: 'preserve-3d'
      }}
    >
      <div
        className="w-full h-full relative rounded-2xl transition-all duration-200"
        style={{
          transform: coords.active
            ? `rotateX(${coords.y}deg) rotateY(${coords.x}deg) scale3d(1.02, 1.02, 1.02)`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          boxShadow: coords.active
            ? '0 22px 44px -10px rgba(0, 0, 0, 0.9)'
            : '0 10px 25px -10px rgba(0, 0, 0, 0.7)',
          transformStyle: 'preserve-3d'
        }}
      >
        {children}

        {/* Specular Glare Reflection on Hover */}
        {coords.active && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${coords.glareX}% ${coords.glareY}%, rgba(255, 255, 255, 0.12) 0%, transparent 60%)`
            }}
          />
        )}
      </div>
    </div>
  );
}
