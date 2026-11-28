import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Layers,
  Terminal,
  Cpu,
  Boxes,
  Zap,
  Play,
  Pause,
  Loader2
} from 'lucide-react';

export default function Carousel3D({ presets = [], onSelectPreset }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [launchingId, setLaunchingId] = useState(null);
  const timerRef = useRef(null);

  const carouselItems = [
    {
      id: 'demo-node-mvc',
      title: 'Node.js Express MVC Starter',
      badge: 'Demonstration App 1',
      tagline: 'Enterprise MVC architecture with MongoDB, JWT Auth, and Cloudinary',
      language: 'JavaScript / Node.js',
      framework: 'Express.js MVC',
      tags: ['MVC Pattern', 'MongoDB Mongoose', 'JWT Middleware', 'Cloudinary Service', 'AppError Handling'],
      gradient: 'from-[#c2b97f]/30 via-slate-900/40 to-slate-900/90',
      borderGlow: 'rgba(194, 185, 127, 0.45)',
      accentColor: 'text-[#c2b97f]',
      badgeBg: 'bg-[#c2b97f]/20 text-[#dfd6ad] border-[#c2b97f]/40',
      buttonBg: 'bg-[#c2b97f] text-slate-950 hover:bg-[#a3985d]',
      icon: 'Node'
    },
    {
      id: 'demo-python-flask',
      title: 'Python Flask REST API',
      badge: 'Demonstration App 2',
      tagline: 'Clean Flask application factory with PyMongo, Blueprints & service layer',
      language: 'Python 3.11',
      framework: 'Flask 3.0 API',
      tags: ['create_app Factory', 'PyMongo DB', 'Blueprint Routing', 'JWT Security', 'HTTP Error Handlers'],
      gradient: 'from-[#c8a2c8]/30 via-slate-900/40 to-slate-900/90',
      borderGlow: 'rgba(200, 162, 200, 0.45)',
      accentColor: 'text-[#c8a2c8]',
      badgeBg: 'bg-[#c8a2c8]/20 text-[#e6d5e6] border-[#c8a2c8]/40',
      buttonBg: 'bg-[#c8a2c8] text-slate-950 hover:bg-[#b087b0]',
      icon: 'Python'
    },
    {
      id: 'demo-react-vite',
      title: 'React 18 + Vite Modern SPA',
      badge: 'Frontend Preset',
      tagline: 'Lightning-fast React frontend with Tailwind CSS, Lucide icons, and Auth Context',
      language: 'JavaScript / React',
      framework: 'React + Vite',
      tags: ['Tailwind CSS', 'Auth Context', 'Protected Routes', 'Axios Client', 'Lucide UI'],
      gradient: 'from-violet-500/30 via-purple-900/40 to-slate-900/90',
      borderGlow: 'rgba(139, 92, 246, 0.45)',
      accentColor: 'text-violet-400',
      badgeBg: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
      buttonBg: 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-400 hover:to-indigo-400',
      icon: 'React'
    },
    {
      id: 'demo-go-gin',
      title: 'Go Gin High-Performance API',
      badge: 'Microservice Preset',
      tagline: 'Blazing-fast Go microservice with Gin, structured middleware & health probes',
      language: 'Go 1.22',
      framework: 'Gin Engine',
      tags: ['Gin Engine', 'Zero Allocations', 'Health Checks', 'REST Endpoints', 'Clean Go Mod'],
      gradient: 'from-teal-500/30 via-emerald-900/40 to-slate-900/90',
      borderGlow: 'rgba(20, 184, 166, 0.45)',
      accentColor: 'text-teal-400',
      badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
      buttonBg: 'bg-gradient-to-r from-teal-400 to-emerald-500 text-slate-950 hover:from-teal-300 hover:to-emerald-400',
      icon: 'Go'
    },
    {
      id: 'demo-cpp-cp',
      title: 'C++ Competitive & CMake Setup',
      badge: 'Algorithmic Preset',
      tagline: 'Modern C++20 setup with fast I/O macros, template headers, and CMake config',
      language: 'C++20',
      framework: 'CMake Build',
      tags: ['C++20 Standard', 'Fast I/O', 'Modular Headers', 'CMakeLists', 'Docker Container'],
      gradient: 'from-rose-500/30 via-pink-900/40 to-slate-900/90',
      borderGlow: 'rgba(244, 63, 94, 0.45)',
      accentColor: 'text-rose-400',
      badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      buttonBg: 'bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-400 hover:to-pink-400',
      icon: 'C++'
    },
    {
      id: 'demo-spring-boot',
      title: 'Spring Boot 3 Enterprise API',
      badge: 'Enterprise Preset',
      tagline: 'Layered Spring Boot 3 REST starter with Maven pom.xml and data JPA layout',
      language: 'Java 17+',
      framework: 'Spring Boot 3',
      tags: ['Spring Web', 'Maven POM', 'Layered Architecture', 'Health Actuator', 'REST DTOs'],
      gradient: 'from-amber-500/30 via-orange-900/40 to-slate-900/90',
      borderGlow: 'rgba(245, 158, 11, 0.45)',
      accentColor: 'text-amber-400',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      buttonBg: 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 hover:from-amber-300 hover:to-orange-400',
      icon: 'Java'
    }
  ];

  // Auto-play timer — rotates every 4 seconds
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
      }, 4000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, carouselItems.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
  };

  return (
    <div
      className="relative w-full py-4 perspective-2000 overflow-hidden"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Top Carousel Navigation Bar */}
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            3D Interactive Showcase Carousel
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1"
            title={isPlaying ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 text-emerald-400" />}
            <span className="text-[10px] hidden sm:inline">{isPlaying ? 'Auto' : 'Paused'}</span>
          </button>

          <button
            onClick={handlePrev}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3D Stage */}
      <div className="relative h-[340px] sm:h-[300px] flex items-center justify-center transform-style-3d">
        {(() => {
          // Calculate 3D positioning for visible items
          const visibleCards = carouselItems.map((item, idx) => {
            let offset = idx - currentIndex;
            const total = carouselItems.length;

            // Wrap around for seamless loop
            if (offset < -Math.floor(total / 2)) offset += total;
            if (offset > Math.floor(total / 2)) offset -= total;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            const translateX = offset * 280;
            const translateZ = isCenter ? 80 : -140 * Math.abs(offset);
            const rotateY = offset * -25;
            const opacity = isCenter ? 1 : Math.max(0.2, 0.7 - Math.abs(offset) * 0.25);
            const scale = isCenter ? 1.05 : 0.88;

            return {
              item,
              idx,
              offset,
              isCenter,
              isVisible,
              translateX,
              translateZ,
              rotateY,
              opacity,
              scale
            };
          }).filter(c => c.isVisible);

          // CRITICAL: Sort cards so the center card is rendered LAST in the DOM tree.
          // This ensures sibling overlapping cards in 3D perspective never intercept
          // or block clicks on the "Launch Template" button.
          visibleCards.sort((a, b) => {
            if (a.isCenter) return 1;
            if (b.isCenter) return -1;
            return Math.abs(b.offset) - Math.abs(a.offset);
          });

          return visibleCards.map(({ item, idx, offset, isCenter, translateX, translateZ, rotateY, opacity, scale }) => {
            return (
              <div
                key={item.id}
                onClick={() => {
                  if (!isCenter) setCurrentIndex(idx);
                }}
                className={`absolute w-[90%] sm:w-[500px] rounded-3xl p-6 sm:p-7 carousel-card border select-none ${
                  isCenter ? 'cursor-default pointer-events-auto z-50' : 'cursor-pointer pointer-events-auto z-10'
                }`}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: isCenter ? 50 : 20 - Math.abs(offset) * 5,
                  background: `linear-gradient(135deg, rgba(10, 10, 14, 0.96), rgba(0, 0, 0, 0.98))`,
                  borderColor: isCenter ? 'rgba(255, 255, 255, 0.28)' : 'rgba(39, 39, 42, 0.7)',
                  boxShadow: isCenter
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.95)'
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.8)'
                }}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${item.badgeBg}`}>
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {item.language}
                  </span>
                </div>

                <h3 className={`text-2xl font-heading font-bold text-white tracking-wide uppercase ${isCenter ? item.accentColor : ''} transition-colors`}>
                  {item.title}
                </h3>

                <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                  {item.tagline}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {item.framework}
                  </span>

                  <button
                    type="button"
                    onClick={async (e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      setLaunchingId(item.id);
                      try {
                        const matchedPreset = presets.find((p) => p.id === item.id) || {
                          id: item.id,
                          name: item.title,
                          language: item.id.includes('python') ? 'python' : item.id.includes('go') ? 'go' : item.id.includes('cpp') ? 'cpp' : item.id.includes('spring') ? 'java' : 'javascript',
                          framework: item.id === 'demo-python-flask' ? 'flask' : item.id === 'demo-react-vite' ? 'react-vite' : item.id === 'demo-go-gin' ? 'gin' : item.id === 'demo-cpp-cp' ? 'cpp-cp' : item.id === 'demo-spring-boot' ? 'spring-boot' : 'express',
                          database: item.id.includes('python') ? 'mongodb' : item.id.includes('react') || item.id.includes('cpp') ? 'none' : 'mongodb',
                          description: item.tagline
                        };
                        await onSelectPreset(matchedPreset);
                      } catch (err) {
                        console.error('Launch error:', err);
                      } finally {
                        setLaunchingId(null);
                      }
                    }}
                    disabled={launchingId === item.id}
                    className={`relative z-50 cursor-pointer pointer-events-auto px-4 py-2 rounded-xl font-bold text-xs shadow-md transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-75 ${item.buttonBg}`}
                  >
                    {launchingId === item.id ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Launching...</span>
                      </>
                    ) : (
                      <>
                        <span>Launch Template</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          });
        })()}
      </div>

      {/* Pagination Indicator Dots */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {carouselItems.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all rounded-full ${
              currentIndex === i
                ? 'w-6 h-2 bg-gradient-to-r from-emerald-400 to-cyan-400'
                : 'w-2 h-2 bg-slate-700 hover:bg-slate-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
