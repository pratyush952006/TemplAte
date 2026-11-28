import React, { useState } from 'react';
import {
  Terminal,
  Layers,
  Sparkles,
  ArrowRight,
  Cpu,
  Code2,
  CheckCircle2,
  Compass,
  Play,
  Zap,
  Box,
  Flame,
  Globe2,
  ChevronRight,
  ShieldCheck,
  Bot
} from 'lucide-react';

export default function OnboardingChoicePage({
  onSelectCompiler,
  onSelectCustomize,
  onDirectGuestCompiler
}) {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between py-10 px-4 sm:px-6 lg:px-8 relative z-10 selection:bg-[#c2b97f]/30">
      {/* Top Brand Banner */}
      <div className="max-w-5xl mx-auto w-full text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#f4f2ea] border border-[#c2b97f]/50 text-[#807647] text-xs font-semibold tracking-wider uppercase mb-4 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#a3985d]" />
          <span>Universal Developer Ecosystem</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-heading font-extrabold text-slate-900 tracking-tight mb-3">
          Choose Your Workflow Portal
        </h1>
        
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Before entering the platform, select whether you want to write and execute code across 27 languages in the interactive compiler or generate custom enterprise application templates with Harshu AI.
        </p>
      </div>

      {/* Main Choice Cards Grid */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-10">
        
        {/* OPTION 1: COMPILER & IDE */}
        <div
          onMouseEnter={() => setHoveredCard('compiler')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 border ${
            hoveredCard === 'compiler'
              ? 'border-emerald-500 shadow-2xl shadow-emerald-500/10 -translate-y-1 bg-gradient-to-b from-[#f0fbf5] to-white'
              : 'border-slate-200 bg-white/90 shadow-lg shadow-slate-200/50 hover:border-slate-300'
          }`}
        >
          {/* Badge */}
          <div className="flex items-center justify-between mb-6">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
              Interactive Execution
            </span>
            <span className="text-xs font-mono font-semibold text-slate-500 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-600" /> 27 Languages
            </span>
          </div>

          {/* Hero Icon */}
          <div className="mb-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-950 text-emerald-400 flex items-center justify-center shadow-md border border-slate-800">
              <Terminal className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 uppercase">
                Online Compiler & IDE
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Source Code • STDIN Input • Console Output
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            Write, compile, and execute code in real-time. Features standard input (STDIN) feeding, zero-lag console outputs, syntax highlighting, and native execution for C, C++, Python, Rust, Go, Java, and 21 more.
          </p>

          {/* Feature Bullets */}
          <div className="space-y-2.5 mb-8 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>C++20, GCC 16.1.0 & Python 3.14 native execution</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Full STDIN stream window for competitive programming</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Real-time syntax validation, execution time & memory metrics</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-4 border-t border-slate-100">
            <button
              onClick={onSelectCompiler}
              className="w-full py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-heading font-bold text-base tracking-wide uppercase transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              <span>Register & Open Compiler</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>

            <button
              onClick={onDirectGuestCompiler}
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Try Live Compiler as Guest (No Sign In)</span>
            </button>
          </div>
        </div>

        {/* OPTION 2: CUSTOMIZE TEMPLATE & HARSHU AI */}
        <div
          onMouseEnter={() => setHoveredCard('customize')}
          onMouseLeave={() => setHoveredCard(null)}
          className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 border ${
            hoveredCard === 'customize'
              ? 'border-[#a3985d] shadow-2xl shadow-[#c2b97f]/20 -translate-y-1 bg-gradient-to-b from-[#faf8f2] to-white'
              : 'border-[#c2b97f]/60 bg-white/90 shadow-lg shadow-[#c2b97f]/10 hover:border-[#a3985d]'
          }`}
        >
          {/* Badge */}
          <div className="flex items-center justify-between mb-6">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#f4f2ea] text-[#807647] border border-[#c2b97f]">
              Template Generator
            </span>
            <span className="text-xs font-mono font-semibold text-purple-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" /> Harshu AI Assistant
            </span>
          </div>

          {/* Hero Icon */}
          <div className="mb-6 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#c2b97f] text-slate-950 flex items-center justify-center shadow-md border border-[#a3985d]">
              <Layers className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 uppercase">
                Customize Template
              </h2>
              <p className="text-xs text-slate-500 font-mono">
                Universal 3D Engine • 1,000 AI Cases • Scaffolding
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            Configure, architect, and generate full-stack projects tailored to your tech stack. Guided by Harshu AI with 1,000 pre-engineered industry cases, 3D animated solar dashboard, and modular blueprints.
          </p>

          {/* Feature Bullets */}
          <div className="space-y-2.5 mb-8 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#807647] flex-shrink-0" />
              <span>Full-stack boilerplates (MERN, Flask, FastAPI, Spring Boot, Gin)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#807647] flex-shrink-0" />
              <span>Harshu AI chatbot with 1,000 searchable enterprise scenarios</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#807647] flex-shrink-0" />
              <span>Integrated Code Explorer, ZIP export & live preview</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-4 border-t border-slate-100">
            <button
              onClick={onSelectCustomize}
              className="w-full py-3 px-5 rounded-xl bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-heading font-bold text-base tracking-wide uppercase transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              <span>Register & Customize Template</span>
              <ArrowRight className="w-4 h-4 text-slate-950" />
            </button>

            <button
              onClick={onSelectCustomize}
              className="w-full py-2.5 px-4 rounded-xl bg-[#faf8f2] hover:bg-[#f4f2ea] text-[#807647] border border-[#c2b97f]/60 text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]"
            >
              <Zap className="w-3.5 h-3.5 text-[#a3985d]" />
              <span>Existing User? Sign In to Dashboard</span>
            </button>
          </div>
        </div>

      </div>

      {/* Footer Info */}
      <div className="max-w-3xl mx-auto w-full text-center border-t border-slate-200/80 pt-6 text-xs text-slate-500">
        <p className="flex items-center justify-center gap-2 flex-wrap">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Secure authentication with JWT & BCrypt</span>
          <span>•</span>
          <span>Both workflows are available inside your account after signing in</span>
        </p>
      </div>
    </div>
  );
}
