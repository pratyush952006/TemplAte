import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  MessageSquareCode,
  X,
  Send,
  Sparkles,
  Undo2,
  FileCode,
  Wand2,
  Bot,
  User,
  Search,
  Layers,
  Shield,
  Database,
  ChevronRight,
  Check,
  Zap,
  ExternalLink
} from 'lucide-react';
import { applyCustomizationCommand } from '../utils/codeCustomizer';
import { CASES, CATEGORIES, searchCases, getCaseByNumber } from '../utils/casesDatabase';
import { api } from '../services/api';

const PROJECT_SUGGESTIONS = [
  '⚡ 1,000 Cases',
  'Apply Case 451 (Redis)',
  'Apply Case 1 (JWT Auth)',
  'Apply Case 601 (Stripe)',
  'Apply Case 751 (Docker)',
  'Change port to 8080',
  'Add CORS'
];

const NO_PROJECT_SUGGESTIONS = [
  '⚡ Browse 1,000 Cases',
  'Create Node.js MVC backend',
  'Create Python Flask REST API',
  'Create React auth frontend',
  'Create Go Gin API'
];

export default function CustomizerChatbot({
  project,
  activeFilePath,
  onUpdateProject,
  onSelectFile,
  onProjectGenerated,
  isOpen,
  setIsOpen
}) {
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [historyStack, setHistoryStack] = useState([]);
  const [showCasesDrawer, setShowCasesDrawer] = useState(false);
  const [caseFilterCategory, setCaseFilterCategory] = useState('all');
  const [caseSearchTerm, setCaseSearchTerm] = useState('');

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I am **Harshu**, your AI code customizer assistant.\n\nI am equipped with **1,000 production developer cases** across 20 domains—from JWT auth, Redis caching, and Stripe payments, to Kubernetes, testing, and security hardening.\n\nAsk me anything (e.g. *"Apply Case 451"*, *"Add Redis cache"*, *"Add Stripe checkout"*, *"Change port to 8080"*), or explore all 1,000 cases below!',
      changedFiles: []
    }
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, showCasesDrawer]);

  const pushMessage = (msg) => {
    setMessages(prev => [...prev, { id: `${Date.now()}-${Math.random()}`, ...msg }]);
  };

  const handleUndo = () => {
    if (historyStack.length === 0 || !onUpdateProject) return;
    const previous = historyStack[historyStack.length - 1];
    setHistoryStack(prev => prev.slice(0, -1));
    onUpdateProject(previous);
    pushMessage({
      role: 'assistant',
      text: 'Reverted the last customization.',
      changedFiles: []
    });
  };

  const handleSend = async (customText) => {
    const query = (customText !== undefined ? customText : input).trim();
    if (!query || busy) return;

    if (customText === undefined) setInput('');
    pushMessage({ role: 'user', text: query });
    setBusy(true);

    try {
      const lower = query.toLowerCase();

      // If user asks to open/show cases drawer
      if (lower.includes('browse 1,000 cases') || lower.includes('browse 1000 cases') || lower === '⚡ 1,000 cases') {
        setShowCasesDrawer(true);
        pushMessage({
          role: 'assistant',
          text: `Opened the **1,000 Cases Explorer** drawer. You can search across all 20 categories and click **Apply** on any case to inject it into your codebase!`,
          changedFiles: []
        });
        setBusy(false);
        return;
      }

      // If user asks to create/generate a brand-new project from chat
      const wantsNewProject =
        (!project && (lower.includes('create') || lower.includes('generate') || lower.includes('build') || lower.includes('node') || lower.includes('flask') || lower.includes('react') || lower.includes('go') || lower.includes('c++'))) ||
        /^(create|generate)\s+(a\s+|an\s+)?(node|python|flask|react|go|c\+\+|spring)/i.test(lower);

      if (wantsNewProject) {
        const parsed = await api.parseRequirements(query);
        const d = parsed?.data || {};
        const generated = await api.generateProject({
          projectName: d.framework === 'flask' ? 'my-flask-api' : d.framework === 'react-vite' ? 'my-react-app' : 'my-custom-app',
          language: d.language || 'javascript',
          framework: d.framework || 'express',
          database: d.database || 'mongodb',
          components: d.components || ['user-model', 'auth-controller', 'api-routes', 'error-handler'],
          requirements: query
        });

        if (generated?.success) {
          if (onProjectGenerated) onProjectGenerated(generated);
          pushMessage({
            role: 'assistant',
            text: `Generated **${generated.metadata?.projectName}** (${generated.metadata?.framework}, **${generated.files?.length || 0} files**) and opened it in Code Explorer!\n\nYou can now customize it with any of our **1,000 cases** (e.g. \`"Apply Case 451"\` for Redis, \`"Add CORS"\`, or click **⚡ 1,000 Cases** in the header).`,
            changedFiles: (generated.files || []).slice(0, 4).map(f => f.path)
          });
          setBusy(false);
          return;
        }
      }

      // Otherwise apply customization / 1,000 cases engine to current project
      const result = applyCustomizationCommand(query, project, activeFilePath);

      if (result.handled) {
        if (result.updatedProject && onUpdateProject) {
          setHistoryStack(prev => [...prev.slice(-9), project]);
          onUpdateProject(result.updatedProject);
        }
        if (result.openFile && onSelectFile) {
          onSelectFile(result.openFile);
        }
        pushMessage({
          role: 'assistant',
          text: result.reply,
          changedFiles: result.changedFiles || []
        });
      } else {
        pushMessage({
          role: 'assistant',
          text:
            result.reply ||
            `I can help with that! Try specific commands like:\n• \`Apply Case 451\` (Redis Cache)\n• \`Apply Case 1\` (JWT Auth)\n• \`Apply Case 601\` (Stripe Checkout)\n• \`Change port to 8080\`\n• \`Search cases security\`\n\nOr click **⚡ 1,000 Cases** above to browse all recipes!`,
          changedFiles: []
        });
      }
    } catch (err) {
      pushMessage({
        role: 'assistant',
        text: `Something went wrong: ${err.message}`,
        changedFiles: []
      });
    } finally {
      setBusy(false);
    }
  };

  // Filtered cases for the interactive 1,000 cases explorer
  const filteredCases = useMemo(() => {
    let list = CASES;
    if (caseFilterCategory !== 'all') {
      list = list.filter(c => c.categoryId === caseFilterCategory);
    }
    if (caseSearchTerm.trim()) {
      const q = caseSearchTerm.toLowerCase().trim();
      list = list.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        String(c.num) === q ||
        c.keywords.some(k => k.toLowerCase().includes(q))
      );
    }
    return list.slice(0, 60);
  }, [caseFilterCategory, caseSearchTerm]);

  const suggestions = project?.files?.length ? PROJECT_SUGGESTIONS : NO_PROJECT_SUGGESTIONS;

  // Format simple **bold** and `code` markdown inline
  const renderFormatted = (text) => {
    return (text || '').split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
      return (
        <div key={i} className={line === '' ? 'h-2' : 'leading-relaxed'}>
          {parts.map((part, j) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={j} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
            }
            if (part.startsWith('*') && part.endsWith('*')) {
              return <em key={j} className="text-[#dfd6ad] italic">{part.slice(1, -1)}</em>;
            }
            if (part.startsWith('`') && part.endsWith('`')) {
              return (
                <code key={j} className="px-1.5 py-0.5 rounded bg-slate-950/90 border border-slate-700/60 text-[#c8a2c8] font-mono text-[11px]">
                  {part.slice(1, -1)}
                </code>
              );
            }
            return <span key={j}>{part}</span>;
          })}
        </div>
      );
    });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Harshu Chat"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-heading font-bold text-sm tracking-wide shadow-2xl shadow-[#c2b97f]/35 border-2 border-[#807647]/50 transition-all hover:scale-105 active:scale-95 group"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-slate-950/40 flex-shrink-0 shadow-sm">
            <img
              src="/harshu.jpg"
              alt="Harshu"
              className="w-full h-full object-cover object-top scale-110"
              draggable={false}
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border border-white" />
          </div>
          <span className="font-heading text-base uppercase tracking-wider">Harshu</span>
          <span className="px-1.5 py-0.2 rounded-full bg-slate-950/80 text-[#dfd6ad] text-[10px] font-mono font-bold">1,000 CASES</span>
        </button>
      )}

      {/* Docked Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[580px] max-h-[86vh] rounded-3xl bg-[#0a0f1e]/95 backdrop-blur-2xl border border-[#c2b97f]/30 shadow-2xl shadow-black/80 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between relative overflow-hidden">
            {/* Soft backdrop glow from Harshu's portrait */}
            <div className="absolute right-0 top-0 bottom-0 w-28 opacity-15 pointer-events-none overflow-hidden">
              <img src="/harshu.jpg" alt="" className="w-full h-full object-cover object-top blur-[1px]" />
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#c2b97f] shadow-md flex-shrink-0">
                <img
                  src="/harshu.jpg"
                  alt="Harshu"
                  className="w-full h-full object-cover object-top scale-115"
                  draggable={false}
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading text-lg font-bold text-white tracking-wide uppercase">Harshu</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#c2b97f]/20 text-[#dfd6ad] border border-[#c2b97f]/40 text-[9px] font-mono font-bold tracking-wider">
                    AI ASSISTANT
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono truncate max-w-[190px]">
                  {project?.metadata?.projectName
                    ? `${project.metadata.projectName} • ${project.files?.length || 0} files`
                    : '1,000 Cases Ready • Online'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 relative z-10">
              {/* 1,000 Cases Toggle Button */}
              <button
                onClick={() => setShowCasesDrawer(!showCasesDrawer)}
                title="Toggle 1,000 Cases Explorer"
                className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 border transition-all ${
                  showCasesDrawer
                    ? 'bg-[#c2b97f] text-slate-950 border-[#c2b97f]'
                    : 'bg-slate-800/90 text-[#dfd6ad] hover:bg-slate-700 border-slate-700 hover:border-[#c2b97f]/50'
                }`}
              >
                <Zap className="w-3 h-3 text-amber-400" />
                <span>1,000 CASES</span>
              </button>

              {historyStack.length > 0 && (
                <button
                  onClick={handleUndo}
                  title="Undo last chat change"
                  className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-amber-300 transition-colors"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close Harshu Chatbot"
                className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive 1,000 Cases Explorer Drawer (When active) */}
          {showCasesDrawer && (
            <div className="flex-1 bg-slate-950/95 border-b border-slate-800 flex flex-col overflow-hidden animate-in fade-in duration-150">
              {/* Search & Category Filter Bar */}
              <div className="p-2.5 bg-slate-900/90 border-b border-slate-800 space-y-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={caseSearchTerm}
                    onChange={(e) => setCaseSearchTerm(e.target.value)}
                    placeholder="Search 1,000 cases (e.g. Redis, JWT, Stripe, Docker, Zod)..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 focus:border-[#c2b97f] text-xs text-white placeholder-slate-500 focus:outline-none"
                  />
                </div>

                {/* Categories Scrollable Pills */}
                <div className="flex gap-1 overflow-x-auto scrollbar-thin pb-1">
                  <button
                    onClick={() => setCaseFilterCategory('all')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap transition-colors ${
                      caseFilterCategory === 'all'
                        ? 'bg-[#c2b97f] text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    All (1,000)
                  </button>
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setCaseFilterCategory(cat.id)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap transition-colors ${
                        caseFilterCategory === cat.id
                          ? 'bg-[#c2b97f] text-slate-950 font-bold'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cases List */}
              <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5 scrollbar-thin">
                <div className="text-[10px] text-slate-400 font-mono px-1 flex justify-between items-center">
                  <span>Showing {filteredCases.length} cases</span>
                  <span>Click Apply to execute directly</span>
                </div>
                {filteredCases.map(c => (
                  <div
                    key={c.id}
                    className="p-2 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-[#c2b97f]/40 flex items-center justify-between gap-2 transition-all hover:bg-slate-900"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 font-bold">
                          #{c.num}
                        </span>
                        <span className="text-xs font-semibold text-slate-200 truncate">
                          {c.title}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                        {c.desc}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setShowCasesDrawer(false);
                        handleSend(`Apply Case ${c.num}`);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-[#c2b97f]/20 hover:bg-[#c2b97f] text-[#dfd6ad] hover:text-slate-950 border border-[#c2b97f]/40 text-[10px] font-mono font-bold tracking-wide transition-all flex items-center gap-1 flex-shrink-0"
                    >
                      <span>Apply</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Messages Feed (Visible when Cases Drawer is closed) */}
          {!showCasesDrawer && (
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs scrollbar-thin">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full overflow-hidden border border-[#c2b97f]/60 shadow-xs flex-shrink-0 mt-0.5">
                      <img
                        src="/harshu.jpg"
                        alt="Harshu"
                        className="w-full h-full object-cover object-top scale-110"
                        draggable={false}
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      m.role === 'user'
                        ? 'bg-[#c2b97f] text-slate-950 font-medium rounded-br-sm'
                        : 'bg-slate-900/90 border border-slate-800 text-slate-300 rounded-bl-sm'
                    }`}
                  >
                    {m.role === 'user' ? <span>{m.text}</span> : renderFormatted(m.text)}

                    {m.changedFiles && m.changedFiles.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-slate-800/80">
                        {m.changedFiles.map(fp => (
                          <button
                            key={fp}
                            onClick={() => onSelectFile && onSelectFile(fp)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] transition-colors"
                          >
                            <FileCode className="w-2.5 h-2.5" />
                            <span>{fp}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {m.role === 'user' && (
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 flex-shrink-0 mt-0.5">
                      <User className="w-3 h-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 border-t border-slate-800/80 bg-slate-950/60 flex gap-1.5 overflow-x-auto scrollbar-thin">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleSend(s)}
                disabled={busy}
                className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-indigo-950 border border-slate-800 hover:border-[#c2b97f]/40 text-[10px] text-slate-300 hover:text-[#dfd6ad] whitespace-nowrap transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-2.5 h-2.5 text-[#c2b97f]" />
                <span>{s}</span>
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-slate-800 bg-[#070b16] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={project ? 'Ask to apply case, change port, add route...' : 'Ask to generate starter project or browse cases...'}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 focus:border-[#c2b97f] text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || busy}
              className="p-2 rounded-xl bg-[#c2b97f] hover:bg-[#a3985d] disabled:opacity-40 text-slate-950 transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
