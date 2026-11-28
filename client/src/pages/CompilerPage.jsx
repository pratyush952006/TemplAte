import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Terminal,
  Code2,
  RotateCcw,
  Copy,
  Check,
  Download,
  FolderGit2,
  Sparkles,
  Maximize2,
  Minimize2,
  Trash2,
  AlertCircle,
  Clock,
  Cpu,
  Layers,
  FileCode,
  Eye,
  CheckCircle2,
  Keyboard,
  Sliders,
  ChevronDown,
  FileText
} from 'lucide-react';
import { api } from '../services/api';
import { SUPPORTED_LANGUAGES, getLanguageById } from '../utils/compilerLanguages';

export default function CompilerPage({ activeProject, onNavigate }) {
  const [selectedLangId, setSelectedLangId] = useState('javascript');
  const [code, setCode] = useState(() => getLanguageById('javascript').starter);
  const [stdin, setStdin] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedOutput, setCopiedOutput] = useState(false);

  const editorRef = useRef(null);
  const currentLang = getLanguageById(selectedLangId);

  // Switch language
  const handleSelectLanguage = (langId) => {
    setSelectedLangId(langId);
    const langObj = getLanguageById(langId);
    setCode(langObj.starter);
    setStdin(langObj.defaultStdin || '');
    setOutput(null);
  };

  // Run/compile code
  const handleRun = async () => {
    setIsRunning(true);
    try {
      const res = await api.executeCode({
        language: selectedLangId,
        code,
        stdin
      });
      setOutput(res);
    } catch (err) {
      setOutput({
        success: false,
        exitCode: 1,
        stdout: '',
        stderr: 'Execution Error: ' + err.message,
        executionTimeMs: 0
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Run full active project simulation
  const handleRunFullProject = async () => {
    if (!activeProject || !activeProject.files || activeProject.files.length === 0) return;
    setIsRunning(true);
    try {
      const res = await api.executeCode({
        language: 'project',
        code: '__RUN_PROJECT__',
        files: activeProject.files
      });
      setOutput(res);
    } catch (err) {
      setOutput({
        success: false,
        exitCode: 1,
        stdout: '',
        stderr: 'Project compilation failed: ' + err.message,
        executionTimeMs: 0
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Import file from active project
  const handleImportFile = (file) => {
    if (!file) return;
    setCode(file.content || '');
    const ext = file.path.split('.').pop().toLowerCase();
    const matched = SUPPORTED_LANGUAGES.find(l => l.ext === ext);
    if (matched) {
      setSelectedLangId(matched.id);
    }
    setOutput(null);
  };

  // Keyboard shortcut Ctrl+Enter to run
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = code.substring(0, start) + '  ' + code.substring(end);
      setCode(updated);
      requestAnimationFrame(() => {
        if (editorRef.current) {
          editorRef.current.selectionStart = editorRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyOutput = () => {
    if (!output) return;
    navigator.clipboard.writeText(output.stdout || output.stderr || '');
    setCopiedOutput(true);
    setTimeout(() => setCopiedOutput(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Compiler Top Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#c2b97f]/20 border border-[#c2b97f]/40 flex items-center justify-center text-[#dfd6ad]">
            <Terminal className="w-5 h-5 text-[#c2b97f]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-heading font-bold text-white tracking-wide uppercase">
                templ<span className="text-[#c2b97f]">A</span>te Multi-Language Compiler & IDE
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold">
                27 LANGUAGES READY
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Write, compile, provide custom STDIN inputs, and inspect real-time outputs across 27 programming languages.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center flex-wrap gap-2">
          {/* 27-Language Selector Dropdown */}
          <div className="relative">
            <select
              value={selectedLangId}
              onChange={(e) => handleSelectLanguage(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-slate-100 focus:outline-none focus:border-[#c2b97f] pr-8 appearance-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} [{l.category}]
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Import File from Current Project (if present) */}
          {activeProject?.files?.length > 0 && (
            <select
              onChange={(e) => {
                const target = activeProject.files.find(f => f.path === e.target.value);
                if (target) handleImportFile(target);
              }}
              defaultValue=""
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="" disabled>Import From Project...</option>
              {activeProject.files.map(f => (
                <option key={f.path} value={f.path}>{f.path}</option>
              ))}
            </select>
          )}

          {/* Run Full Project Simulation Button */}
          {activeProject?.files?.length > 0 && (
            <button
              onClick={handleRunFullProject}
              disabled={isRunning}
              className="px-3 py-1.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-semibold transition-all flex items-center gap-1.5"
              title="Boot and probe all API routes in active project"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Test Project</span>
            </button>
          )}

          {/* Reset Code Button */}
          <button
            onClick={() => {
              setCode(currentLang.starter);
              setStdin('');
              setOutput(null);
            }}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Reset code to default boilerplate"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Primary Run Code Button */}
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="px-5 py-2 rounded-xl bg-[#c2b97f] hover:bg-[#a3985d] disabled:opacity-50 text-slate-950 font-heading font-bold text-sm tracking-wide shadow-lg shadow-[#c2b97f]/30 border-2 border-[#807647]/50 transition-all flex items-center gap-2 active:scale-95"
          >
            <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Compiling...' : 'Run Code'}</span>
            <kbd className="hidden sm:inline px-1.5 py-0.2 rounded bg-slate-950/20 text-[10px] font-mono">
              Ctrl+↵
            </kbd>
          </button>
        </div>
      </div>

      {/* 3-Window Layout:
          Left Pane (Col 7): Source Code Window
          Right Pane (Col 5): Stacked Input (STDIN) Window + Output (Console) Window
      */}
      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-800 bg-[#090d16] overflow-hidden shadow-2xl h-[660px]">
        {/* WINDOW 1: Source Code Window (7 Columns) */}
        <div className="lg:col-span-7 h-full flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#080c14]">
          {/* Window 1 Header */}
          <div className="h-10 px-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#c2b97f]" />
              <span className="font-mono text-slate-200 uppercase font-semibold text-[11px] tracking-wider">
                Source Code ({currentLang.name})
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {lines.length} lines • {code.length} chars
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[10px] font-mono text-[#c8a2c8]">
                .{currentLang.ext}
              </span>
              <button
                onClick={handleCopyCode}
                className="px-2 py-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-[11px]"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                <span>{copiedCode ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          {/* Editor Area with line numbers gutter */}
          <div className="flex-1 flex overflow-hidden relative">
            <div className="w-12 py-3 bg-[#070a10] border-r border-slate-800/80 text-right pr-2 select-none text-[12px] font-mono text-slate-600 leading-relaxed overflow-hidden">
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              ref={editorRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck="false"
              placeholder={`Write or paste your ${currentLang.name} code here...`}
              className="flex-1 p-3 bg-transparent text-slate-100 font-mono text-[13px] leading-relaxed resize-none focus:outline-none overflow-y-auto selection:bg-[#c2b97f]/30"
            />
          </div>
        </div>

        {/* Right Section (5 Columns): WINDOW 2 (Input Window) + WINDOW 3 (Output Window) */}
        <div className="lg:col-span-5 h-full flex flex-col bg-[#05080f]">
          {/* WINDOW 2: Custom Input Window (STDIN) - Top Half */}
          <div className="h-44 flex flex-col border-b border-slate-800 bg-[#070b14]">
            <div className="h-9 px-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <Keyboard className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-mono text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Input Window (STDIN)
                </span>
                {stdin.trim() && (
                  <span className="px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 text-[9px] font-mono">
                    Active
                  </span>
                )}
              </div>
              {stdin && (
                <button
                  onClick={() => setStdin('')}
                  className="text-[10px] text-slate-500 hover:text-slate-300 flex items-center gap-0.5"
                  title="Clear input"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <textarea
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              placeholder="Enter standard input (STDIN) to feed to your program (e.g. 5, custom text, numbers)..."
              className="flex-1 p-2.5 bg-transparent text-slate-200 font-mono text-xs focus:outline-none resize-none placeholder-slate-600 leading-relaxed"
            />
          </div>

          {/* WINDOW 3: Output Window (Console / Terminal) - Bottom Half */}
          <div className="flex-1 flex flex-col min-h-0 bg-[#05080f]">
            <div className="h-9 px-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#c2b97f]" />
                <span className="font-mono text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Output Window (Console)
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {output && (
                  <>
                    <button
                      onClick={handleCopyOutput}
                      className="px-2 py-0.5 rounded text-[10px] text-slate-400 hover:text-white hover:bg-slate-800 flex items-center gap-1"
                      title="Copy output"
                    >
                      {copiedOutput ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedOutput ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      onClick={() => setOutput(null)}
                      className="p-1 rounded text-slate-500 hover:text-slate-300"
                      title="Clear output"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Output Stream Body */}
            <div className="flex-1 overflow-y-auto p-3 font-mono text-xs space-y-2.5 scrollbar-thin">
              {/* Status Banner */}
              {output && (
                <div className={`p-2 rounded-xl border flex items-center justify-between text-[11px] ${
                  output.success
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                }`}>
                  <div className="flex items-center gap-1.5">
                    {output.success ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                    )}
                    <span className="font-bold">
                      {output.success ? 'Execution Succeeded' : 'Execution Failed'} (Exit {output.exitCode})
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-400 text-[10px]">
                    {output.executionTimeMs !== undefined && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>{output.executionTimeMs}ms</span>
                      </span>
                    )}
                    {output.memoryUsage && (
                      <span className="flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-slate-500" />
                        <span>{output.memoryUsage}</span>
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Standard Output Text */}
              {output?.stdout && (
                <div className="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 whitespace-pre-wrap leading-relaxed selection:bg-[#c2b97f]/30">
                  {output.stdout}
                </div>
              )}

              {/* Standard Error Text */}
              {output?.stderr && (
                <div className="p-2.5 rounded-xl bg-rose-950/30 border border-rose-800/60 text-rose-300 whitespace-pre-wrap leading-relaxed">
                  {output.stderr}
                </div>
              )}

              {/* Blank State before Run */}
              {!output && !isRunning && (
                <div className="h-32 flex flex-col items-center justify-center text-center text-slate-500 space-y-1.5">
                  <Terminal className="w-6 h-6 text-slate-700" />
                  <p className="text-xs">Click "Run Code" or press Ctrl+Enter to compile.</p>
                  <p className="text-[10px] text-slate-600">Output and diagnostics will stream here.</p>
                </div>
              )}

              {/* Running Spinner */}
              {isRunning && (
                <div className="h-32 flex flex-col items-center justify-center text-center text-[#dfd6ad] space-y-2">
                  <div className="w-5 h-5 border-2 border-[#c2b97f] border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs font-mono">Compiling {currentLang.name} code...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
