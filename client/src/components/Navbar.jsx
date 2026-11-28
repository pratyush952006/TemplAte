import React, { useState } from 'react';
import {
  Search,
  PlusCircle,
  FolderGit2,
  Sparkles,
  History,
  Bookmark,
  LogOut,
  User,
  Sliders,
  ChevronDown,
  Terminal
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenRoadmap,
  onSearchFocus
}) {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-xl shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-4 min-w-0">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0"
          >
            {/* Logo image — new 3D-printer logo */}
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-xs p-1 group-hover:scale-105 group-hover:border-slate-400 transition-all duration-300 flex-shrink-0 flex items-center justify-center">
              <img
                src="/logo.png"
                alt="templAte"
                className="w-full h-full object-contain"
                draggable={false}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold tracking-wide font-heading text-slate-900">
                  templ<span className="italic font-extrabold text-[#c2b97f]">A</span>te
                </span>
                <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-mono hidden lg:inline">
                  v1.2
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-sans hidden xl:block">
                Your Code. Your Structure. Your Foundation.
              </p>
            </div>
          </div>

          {/* Navigation Links with vibrant active states */}
          <nav className="hidden lg:flex items-center gap-1 ml-2 text-xs font-medium">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-slate-900 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'generator'
                  ? 'bg-[#c2b97f] text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-[#807647] hover:bg-[#faf8f2]'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-[#807647]" />
              <span>Generator</span>
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'preview'
                  ? 'bg-cyan-600 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-cyan-700 hover:bg-cyan-50'
              }`}
            >
              <FolderGit2 className="w-4 h-4 text-cyan-500" />
              <span>Code Explorer</span>
            </button>
            <button
              onClick={() => setActiveTab('compiler')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'compiler'
                  ? 'bg-[#c2b97f] text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-[#807647] hover:bg-[#faf8f2]'
              }`}
            >
              <Terminal className="w-4 h-4 text-[#807647]" />
              <span>Compiler</span>
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'saved'
                  ? 'bg-amber-600 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-amber-700 hover:bg-amber-50'
              }`}
            >
              <Bookmark className="w-4 h-4 text-amber-500" />
              <span>Saved</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-all ${
                activeTab === 'history'
                  ? 'bg-violet-600 text-white font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-violet-700 hover:bg-violet-50'
              }`}
            >
              <History className="w-4 h-4 text-violet-500" />
              <span>History</span>
            </button>
            <button
              onClick={onOpenRoadmap}
              className="px-2.5 py-1.5 rounded-xl flex items-center gap-1 text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 transition-all text-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden xl:inline">Phase 2 AI</span>
            </button>
          </nav>
        </div>

        {/* Right Section: Search & User Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Quick Search */}
          <div
            onClick={onSearchFocus}
            className="hidden 2xl:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-500 hover:border-slate-400 cursor-pointer w-36 justify-between transition-colors shadow-inner"
          >
            <div className="flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span>Search...</span>
            </div>
            <kbd className="px-1 py-0.5 rounded bg-white text-[9px] text-slate-500 border border-slate-200 font-mono">
              /
            </kbd>
          </div>

          {/* Create CTA */}
          <button
            onClick={() => setActiveTab('generator')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-heading font-bold text-sm tracking-wide transition-all active:scale-95 shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5 stroke-[2.4]" />
            <span className="hidden sm:inline">New</span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1 pr-3 rounded-full bg-slate-100 border border-slate-200 hover:border-slate-300 text-xs text-slate-800 font-sans transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-[#c2b97f] flex items-center justify-center font-heading font-bold text-slate-950 uppercase text-[12px]">
                {user?.name ? user.name[0] : 'U'}
              </div>
              <span className="hidden sm:inline font-medium tracking-tight max-w-[120px] truncate">
                {user?.name || 'Developer'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl shadow-black/80 py-2 z-50 text-xs text-slate-300 animate-in fade-in slide-in-from-top-2 duration-150 backdrop-blur-xl">
                  <div className="px-3.5 py-2.5 border-b border-slate-800">
                    <p className="font-semibold text-white truncate">{user?.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                  </div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onOpenSettings();
                    }}
                    className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                    Account Settings
                  </button>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setActiveTab('saved');
                    }}
                    className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                    My Saved Templates
                  </button>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onOpenRoadmap();
                    }}
                    className="w-full px-3.5 py-2 text-left flex items-center gap-2 hover:bg-slate-800 hover:text-indigo-300 text-indigo-400 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Phase 2 AI Roadmap
                  </button>

                  <div className="border-t border-slate-800 my-1"></div>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      logout();
                    }}
                    className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
