import React, { useState, useEffect } from 'react';
import {
  PlusCircle,
  Search,
  Sparkles,
  ArrowRight,
  FolderGit2,
  Bookmark,
  Layers,
  History,
  Terminal,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  ChevronRight,
  Code2,
  Boxes,
  Cpu,
  Zap,
  Braces
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Carousel3D from '../components/Carousel3D';
import Card3D from '../components/Card3D';
import AnimatedTerminal from '../components/AnimatedTerminal';

export default function DashboardPage({
  onSelectPreset,
  onStartGenerator,
  onPreviewProject,
  catalog,
  onOpenRoadmap
}) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [recentProjects, setRecentProjects] = useState([]);
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [histRes, savedRes] = await Promise.all([
          api.getHistory().catch(() => ({ data: [] })),
          api.getSavedTemplates().catch(() => ({ data: [] }))
        ]);
        if (histRes.data) setRecentProjects(histRes.data);
        if (savedRes.data) setSavedTemplates(savedRes.data);
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoadingStats(false);
      }
    }
    loadData();
  }, []);

  const demoNodePreset = catalog?.presets?.find(p => p.id === 'demo-node-mvc');
  const demoFlaskPreset = catalog?.presets?.find(p => p.id === 'demo-python-flask');

  const filteredLanguages = (catalog?.languages || []).filter(lang =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFrameworks = (catalog?.frameworks || []).filter(fw =>
    fw.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    fw.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Vibrant language color themes
  const getLanguageTheme = (langId) => {
    switch (langId) {
      case 'javascript':
        return {
          bg: 'bg-amber-500/15',
          border: 'border-amber-500/30 hover:border-amber-400',
          text: 'text-amber-400',
          glow: 'rgba(245, 158, 11, 0.3)'
        };
      case 'typescript':
        return {
          bg: 'bg-blue-500/15',
          border: 'border-blue-500/30 hover:border-blue-400',
          text: 'text-blue-400',
          glow: 'rgba(59, 130, 246, 0.3)'
        };
      case 'python':
        return {
          bg: 'bg-cyan-500/15',
          border: 'border-cyan-500/30 hover:border-cyan-400',
          text: 'text-cyan-400',
          glow: 'rgba(6, 182, 212, 0.3)'
        };
      case 'cpp':
      case 'c':
        return {
          bg: 'bg-rose-500/15',
          border: 'border-rose-500/30 hover:border-rose-400',
          text: 'text-rose-400',
          glow: 'rgba(244, 63, 94, 0.3)'
        };
      case 'java':
        return {
          bg: 'bg-orange-500/15',
          border: 'border-orange-500/30 hover:border-orange-400',
          text: 'text-orange-400',
          glow: 'rgba(249, 115, 22, 0.3)'
        };
      case 'go':
        return {
          bg: 'bg-teal-500/15',
          border: 'border-teal-500/30 hover:border-teal-400',
          text: 'text-teal-400',
          glow: 'rgba(20, 184, 166, 0.3)'
        };
      case 'rust':
        return {
          bg: 'bg-red-500/15',
          border: 'border-red-500/30 hover:border-red-400',
          text: 'text-red-400',
          glow: 'rgba(239, 68, 68, 0.3)'
        };
      case 'php':
        return {
          bg: 'bg-indigo-500/15',
          border: 'border-indigo-500/30 hover:border-indigo-400',
          text: 'text-indigo-400',
          glow: 'rgba(99, 102, 241, 0.3)'
        };
      default:
        return {
          bg: 'bg-emerald-500/15',
          border: 'border-emerald-500/30 hover:border-emerald-400',
          text: 'text-emerald-400',
          glow: 'rgba(16, 185, 129, 0.3)'
        };
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 relative z-10">
      {/* 1. Welcome Section & 3D Interactive Hero — with Animated Terminal */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-950/90 border border-zinc-800 shadow-2xl backdrop-blur-xl">

        <div className="relative z-10 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row gap-6 items-stretch">
            {/* Left: Welcome text & CTA */}
            <div className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c2b97f]/15 border border-[#c2b97f]/40 text-[#807647] dark:text-[#d6cca0] text-xs font-semibold shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#c2b97f]" />
                  <span>3D Engine Online • Universal Code Generator</span>
                </div>
                <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white tracking-wide uppercase">
                  Welcome back,{' '}
                  <span className="text-[#c2b97f]">
                    {user?.name || 'Developer'}
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Design and generate scalable, production-grade starter skeletons in seconds. Clean MVC, layered services, and standard conventions across multiple languages and frameworks.
                </p>

                {/* Syntax-colored decorator line */}
                <div className="flex items-center gap-1 text-[10px] font-mono pt-1">
                  <span className="text-[#c8a2c8]">import</span>
                  <span className="text-[#c2b97f]">{'{ Generator }'}</span>
                  <span className="text-slate-500">from</span>
                  <span className="text-[#d6cca0]">'templAte'</span>
                  <span className="text-slate-600">;</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={() => onStartGenerator()}
                  className="px-6 py-3 rounded-2xl bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-heading font-bold text-base tracking-wide uppercase transition-all shadow-lg shadow-[#c2b97f]/25 flex items-center justify-center gap-2 active:scale-95"
                >
                  <PlusCircle className="w-4 h-4 stroke-[2.5]" />
                  <span>Create New Template</span>
                </button>
                <button
                  onClick={onOpenRoadmap}
                  className="px-4 py-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-[#d6cca0] font-semibold text-xs transition-colors flex items-center justify-center gap-2 border border-[#c2b97f]/40"
                >
                  <Sparkles className="w-4 h-4 text-[#c2b97f]" />
                  <span>Phase 2 AI Vision</span>
                </button>
              </div>
            </div>

            {/* Right: Animated Terminal (Live Generation Preview) */}
            <div className="flex-1 min-w-0 lg:max-w-md">
              <AnimatedTerminal />
            </div>
          </div>
        </div>
      </div>

      {/* 2. 3D Animation Carousel */}
      <div className="p-4 sm:p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl shadow-2xl stack-card-3d">
        <Carousel3D
          presets={catalog?.presets || []}
          onSelectPreset={onSelectPreset}
        />
      </div>

      {/* 3. Global Search Bar with Neon Border */}
      <div className="relative max-w-xl mx-auto">
        <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-3.5 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search languages, frameworks, or keywords (e.g. Node, Flask, MVC, React)..."
          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800 focus:border-cyan-400 focus:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)] text-sm text-slate-100 placeholder-slate-500 focus:outline-none transition-all shadow-inner shadow-black/40"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-3 text-xs text-slate-500 hover:text-slate-300"
          >
            Clear
          </button>
        )}
      </div>

      {/* 4. Section 8 Mandatory Showcase: Two Demonstration Applications with 3D Tilt */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
              <Boxes className="w-6 h-6 text-emerald-600" />
              <span>Featured Demonstration Applications</span>
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              Generated from the universal modular template engine to prove multi-language versatility.
            </p>
          </div>
          <span className="text-[11px] text-cyan-600 font-mono hidden sm:inline flex items-center gap-1">
            <Braces className="w-3.5 h-3.5" />
            Interactive 3D Cards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* App 1: Node.js Backend Starter (3D Card) */}
          <Card3D
            glowColor="rgba(194, 185, 127, 0.35)"
            onClick={() => onSelectPreset(demoNodePreset || { id: 'demo-node-mvc' })}
          >
            <div className="p-7 rounded-2xl bg-gradient-to-br from-slate-900/95 via-slate-900 to-slate-950 border border-[#c2b97f]/40 hover:border-[#c2b97f] transition-all flex flex-col justify-between h-full group stack-card-3d">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#c2b97f]/15 text-[#dfd6ad] border border-[#c2b97f]/40 text-[10px] font-bold uppercase tracking-wider">
                      Demonstration Application 1
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-2 group-hover:text-[#c2b97f] transition-colors uppercase tracking-wide">
                      Node.js Backend Starter
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#c2b97f]/20 border border-[#c2b97f]/40 flex items-center justify-center text-[#dfd6ad] font-bold text-sm font-mono shadow-md">
                    JS
                  </div>
                </div>

                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  Complete MVC architecture with Express.js, MongoDB (Mongoose), User model, JWT authentication controller & middleware, routes, Cloudinary image upload service, and centralized AppError handling.
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {['Express.js', 'MongoDB', 'MVC', 'JWT Auth', 'Cloudinary', 'AppError'].map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] text-[#dfd6ad] font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">18 Files • Full MVC</span>
                <div className="px-4 py-2 rounded-xl bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all">
                  <span>Launch & Customize</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Card3D>

          {/* App 2: Python Flask REST API (3D Card) */}
          <Card3D
            glowColor="rgba(200, 162, 200, 0.35)"
            onClick={() => onSelectPreset(demoFlaskPreset || { id: 'demo-python-flask' })}
          >
            <div className="p-7 rounded-2xl bg-gradient-to-br from-slate-900/95 via-slate-900 to-slate-950 border border-[#c8a2c8]/40 hover:border-[#c8a2c8] transition-all flex flex-col justify-between h-full group stack-card-3d">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#c8a2c8]/15 text-[#e6d5e6] border border-[#c8a2c8]/40 text-[10px] font-bold uppercase tracking-wider">
                      Demonstration Application 2
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-white mt-2 group-hover:text-[#c8a2c8] transition-colors uppercase tracking-wide">
                      Python Flask REST API
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#c8a2c8]/20 border border-[#c8a2c8]/40 flex items-center justify-center text-[#e6d5e6] font-bold text-sm font-mono shadow-md">
                    PY
                  </div>
                </div>

                <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                  Enterprise Flask application factory pattern (`create_app`), PyMongo/MongoDB configuration, modular Blueprint routing, User management, JWT token authentication, service layer, and HTTP error handlers.
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {['Python 3.11', 'Flask 3.0', 'Blueprints', 'PyMongo', 'JWT Auth', 'Cloudinary'].map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-[10px] text-[#e6d5e6] font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">13 Files • Blueprints</span>
                <div className="px-4 py-2 rounded-xl bg-[#c8a2c8] hover:bg-[#b087b0] text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all">
                  <span>Launch & Customize</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Card3D>
        </div>
      </div>

      {/* 5. Programming Languages Showcase Grid with Distinct Colorful Themes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
            <Terminal className="w-5 h-5 text-indigo-600" />
            <span>Supported Languages</span>
          </h2>
          <span className="text-xs text-slate-600 font-mono">
            {filteredLanguages.length} Languages Ready
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {filteredLanguages.map(lang => {
            const theme = getLanguageTheme(lang.id);
            return (
              <Card3D
                key={lang.id}
                glowColor={theme.glow}
                intensity={8}
                onClick={() => onStartGenerator({ language: lang.id })}
              >
                <div className={`p-4 rounded-2xl bg-slate-900/80 border ${theme.border} transition-all text-left group stack-card-3d`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-mono text-xs font-bold uppercase ${theme.text}`}>
                      {lang.id.slice(0, 3)}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 text-slate-500 group-hover:${theme.text} group-hover:translate-x-0.5 transition-all`} />
                  </div>
                  <div className="font-bold text-xs text-white group-hover:text-slate-100">
                    {lang.name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 truncate font-mono">
                    {lang.defaultFramework}
                  </div>
                </div>
              </Card3D>
            );
          })}
        </div>
      </div>

      {/* 6. Popular Frameworks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
            <Cpu className="w-5 h-5 text-cyan-600" />
            <span>Popular Frameworks & Environments</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredFrameworks.map(fw => (
            <Card3D
              key={fw.id}
              glowColor="rgba(99, 102, 241, 0.25)"
              intensity={7}
              onClick={() => onStartGenerator({ language: fw.language, framework: fw.id })}
            >
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 transition-all group h-full flex flex-col justify-between stack-card-3d">
                <div>
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-sm text-white group-hover:text-indigo-300 transition-colors uppercase tracking-wide">
                      {fw.name}
                    </h4>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/60">
                      {fw.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                    {fw.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {fw.tags.map(t => (
                    <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </div>

      {/* 7. Recently Generated Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-slate-900 flex items-center gap-2 uppercase tracking-wide">
            <History className="w-5 h-5 text-emerald-600" />
            <span>Recently Generated Codebases</span>
          </h2>
          <span className="text-xs text-slate-600 font-mono">
            {recentProjects.length} Records
          </span>
        </div>

        {recentProjects.length === 0 ? (
          <div className="p-8 rounded-2xl border border-slate-200 bg-white/90 text-center shadow-xs">
            <FolderGit2 className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-xs text-slate-600 font-medium">No projects generated yet.</p>
            <p className="text-[11px] text-slate-500 mt-1">
              Use the Generator or click one of the Demonstration Applications above to generate your first starter.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl stack-card-3d">
            <div className="divide-y divide-slate-800">
              {recentProjects.slice(0, 5).map(proj => (
                <div
                  key={proj._id || proj.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-800/30 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-white font-mono">
                        {proj.projectName}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                        {proj.framework}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {proj.fileCount || 0} files • {proj.totalLines || 0} LOC
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {proj.summary || 'Generated template'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[10px] text-slate-500 mr-2 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3" />
                      {new Date(proj.createdAt).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => onStartGenerator({
                        language: proj.language,
                        framework: proj.framework,
                        projectName: proj.projectName
                      })}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                    >
                      Re-generate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
