import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  FolderGit2,
  Check,
  Bookmark,
  FileText,
  ArrowLeft,
  Settings,
  MessageSquareCode,
  Play,
  Terminal,
  X,
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu
} from 'lucide-react';
import FileTree from '../components/FileTree';
import CodeViewer from '../components/CodeViewer';
import { api } from '../services/api';
import { rebuildFileTree, recalculateMetadata } from '../utils/codeCustomizer';

export default function PreviewPage({
  project,
  onUpdateProject,
  activeFilePath: controlledActivePath,
  onSelectFile: onControlledSelectFile,
  onOpenChatbot,
  onBackToGenerator
}) {
  const [internalActivePath, setInternalActivePath] = useState(
    project?.files && project.files.length > 0 ? project.files[0].path : ''
  );
  const activeFilePath = controlledActivePath || internalActivePath;
  const setActiveFilePath = (path) => {
    setInternalActivePath(path);
    if (onControlledSelectFile) onControlledSelectFile(path);
  };

  const [downloadingZip, setDownloadingZip] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState(null);
  const [compilingFile, setCompilingFile] = useState(false);

  const handleCompileCurrentFile = async () => {
    const fileToRun = project?.files?.find(f => f.path === activeFilePath) || project?.files?.[0];
    if (!fileToRun) return;

    setCompilingFile(true);
    setShowTerminal(true);
    try {
      const ext = fileToRun.path.split('.').pop().toLowerCase();
      let lang = 'javascript';
      if (ext === 'py') lang = 'python';
      else if (ext === 'cpp' || ext === 'hpp' || ext === 'h') lang = 'cpp';
      else if (ext === 'go') lang = 'go';
      else if (ext === 'html') lang = 'react';

      const res = await api.executeCode({
        language: lang,
        code: fileToRun.content || '',
        files: project.files
      });
      setTerminalOutput(res);
    } catch (err) {
      setTerminalOutput({
        success: false,
        exitCode: 1,
        stdout: '',
        stderr: 'Execution Error: ' + err.message,
        executionTimeMs: 0
      });
    } finally {
      setCompilingFile(false);
    }
  };

  // Track original generated file contents for Revert support
  const originalsRef = useRef({});
  const lastProjectIdRef = useRef(null);

  useEffect(() => {
    const projKey = project?.metadata?.generatedAt || project?.metadata?.projectName;
    if (project?.files && project.files.length > 0 && projKey !== lastProjectIdRef.current) {
      lastProjectIdRef.current = projKey;
      const map = {};
      for (const f of project.files) {
        map[f.path] = f.content;
      }
      originalsRef.current = map;
      setActiveFilePath(project.files[0].path);
    }
  }, [project]);

  if (!project || !project.files || project.files.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400 space-y-4">
        <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto" />
        <h2 className="text-lg font-bold text-white">No Generated Project In Memory</h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          Please select a template from the dashboard, customize one in the Generator, or ask Harshu to build one!
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={onBackToGenerator}
            className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
          >
            Go to Generator
          </button>
          {onOpenChatbot && (
            <button
              onClick={onOpenChatbot}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <MessageSquareCode className="w-3.5 h-3.5" />
              <span>Ask Chatbot</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  const activeFile = project.files.find(f => f.path === activeFilePath) || project.files[0];
  const metadata = project.metadata || {};
  const isEdited =
    originalsRef.current[activeFile?.path] !== undefined &&
    originalsRef.current[activeFile?.path] !== activeFile?.content;

  const handleUpdateFileContent = (filePath, newContent) => {
    if (!onUpdateProject) return;
    const updatedFiles = project.files.map(f =>
      f.path === filePath ? { ...f, content: newContent } : f
    );
    onUpdateProject({
      ...project,
      files: updatedFiles,
      fileTree: rebuildFileTree(updatedFiles),
      metadata: recalculateMetadata(project, updatedFiles)
    });
  };

  const handleRevertFile = (filePath) => {
    const orig = originalsRef.current[filePath];
    if (orig !== undefined) {
      handleUpdateFileContent(filePath, orig);
    }
  };

  // Download complete project as real ZIP file (includes user edits & chatbot changes)
  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      const blob = await api.downloadZip(project.files, metadata.projectName || 'template-app');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${(metadata.projectName || 'template-app').toLowerCase().replace(/[^a-z0-9-_]/g, '-')}.zip`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to download ZIP: ' + err.message);
    } finally {
      setDownloadingZip(false);
    }
  };

  const handleSaveToFavorites = async () => {
    setSavingFavorite(true);
    try {
      await api.saveTemplate({
        name: metadata.projectName,
        language: metadata.languageId || metadata.language,
        framework: metadata.frameworkId || metadata.framework,
        database: metadata.database,
        components: metadata.components,
        description: `Generated ${metadata.framework} skeleton with ${metadata.components?.length || 0} modular components.`
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err) {
      alert('Could not save template: ' + err.message);
    } finally {
      setSavingFavorite(false);
    }
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      {/* Top Action Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToGenerator}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Modify parameters"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white font-mono tracking-tight">
                {metadata.projectName || 'generated-app'}
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                {metadata.framework}
              </span>
              <span className="text-xs text-slate-500 font-mono hidden sm:inline">
                {metadata.fileCount} files • {metadata.totalLines} lines • {(metadata.totalBytes / 1024).toFixed(1)} KB
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Click <span className="text-emerald-400 font-medium">Edit Code</span> to type directly or use <span className="text-indigo-400 font-medium">Harshu</span> for quick changes.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          {onOpenChatbot && (
            <button
              onClick={onOpenChatbot}
              className="px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/40 text-indigo-300 font-medium transition-colors flex items-center gap-1.5"
            >
              <MessageSquareCode className="w-3.5 h-3.5 text-indigo-400" />
              <span>Harshu</span>
            </button>
          )}

          {/* Quick Tab to README */}
          <button
            onClick={() => setActiveFilePath('README.md')}
            className={`px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
              activeFilePath === 'README.md'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>README Guide</span>
          </button>

          {/* Quick Tab to .env.example */}
          <button
            onClick={() => setActiveFilePath('.env.example')}
            className={`px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
              activeFilePath === '.env.example'
                ? 'bg-slate-800 text-white border-slate-700'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>.env.example</span>
          </button>

          {/* Save to Favorites */}
          <button
            onClick={handleSaveToFavorites}
            disabled={savingFavorite || savedSuccess}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1.5"
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5 text-slate-400" />
                <span>Save to Favorites</span>
              </>
            )}
          </button>

          {/* Compile & Run Current File Button */}
          <button
            onClick={handleCompileCurrentFile}
            disabled={compilingFile}
            className="px-3.5 py-1.5 rounded-lg bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-bold font-mono transition-all shadow-md shadow-[#c2b97f]/25 border border-[#807647]/50 flex items-center gap-1.5 active:scale-95"
            title="Compile and run active file in compiler"
          >
            <Play className={`w-3.5 h-3.5 fill-current ${compilingFile ? 'animate-spin' : ''}`} />
            <span>{compilingFile ? 'Compiling...' : 'Run File'}</span>
          </button>

          {/* Download Complete ZIP */}
          <button
            onClick={handleDownloadZip}
            disabled={downloadingZip}
            className="px-4 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{downloadingZip ? 'Packaging ZIP...' : 'Download ZIP'}</span>
          </button>
        </div>
      </div>

      {/* Split-Pane Code Explorer Studio */}
      <div className="grid grid-cols-1 md:grid-cols-12 rounded-2xl border border-slate-800 bg-[#090d16] overflow-hidden shadow-2xl h-[650px]">
        {/* Left 4 Cols: Hierarchical File Explorer */}
        <div className="md:col-span-4 lg:col-span-3 h-full border-b md:border-b-0 md:border-r border-slate-800">
          <FileTree
            tree={project.fileTree}
            activeFilePath={activeFilePath}
            onSelectFile={(path) => setActiveFilePath(path)}
            projectName={metadata.projectName}
          />
        </div>

        {/* Right 8 Cols: Live Editable Code Viewer */}
        <div className="md:col-span-8 lg:col-span-9 h-full">
          <CodeViewer
            file={activeFile}
            onUpdateFileContent={handleUpdateFileContent}
            isEdited={isEdited}
            onRevertFile={handleRevertFile}
          />
        </div>
      </div>

      {/* Compiler Execution Terminal Drawer (When active) */}
      {showTerminal && (
        <div className="rounded-2xl border border-slate-800 bg-[#070b14] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-150">
          {/* Terminal Header */}
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#c2b97f]" />
              <span className="font-mono text-slate-200 font-bold text-[11px] tracking-wider uppercase">
                Compiler Terminal: {activeFile?.path || 'Console'}
              </span>
              {terminalOutput && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                  terminalOutput.success
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                }`}>
                  {terminalOutput.success ? 'Exit Code 0 (Success)' : `Exit Code ${terminalOutput.exitCode || 1} (Failed)`}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {terminalOutput?.executionTimeMs !== undefined && (
                <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{terminalOutput.executionTimeMs}ms</span>
                </span>
              )}
              {terminalOutput?.memoryUsage && (
                <span className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                  <Cpu className="w-3 h-3 text-slate-500" />
                  <span>{terminalOutput.memoryUsage}</span>
                </span>
              )}
              <button
                onClick={handleCompileCurrentFile}
                disabled={compilingFile}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-mono text-[11px] flex items-center gap-1 transition-colors"
              >
                <Play className="w-3 h-3 text-[#c2b97f]" />
                <span>Re-run</span>
              </button>
              <button
                onClick={() => setShowTerminal(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 font-mono text-xs max-h-56 overflow-y-auto space-y-2 scrollbar-thin">
            {compilingFile && (
              <div className="flex items-center gap-2 text-[#dfd6ad]">
                <div className="w-4 h-4 border-2 border-[#c2b97f] border-t-transparent rounded-full animate-spin" />
                <span>Compiling and executing {activeFile?.path}...</span>
              </div>
            )}

            {!compilingFile && terminalOutput?.stdout && (
              <div className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                {terminalOutput.stdout}
              </div>
            )}

            {!compilingFile && terminalOutput?.stderr && (
              <div className="text-rose-400 whitespace-pre-wrap leading-relaxed">
                {terminalOutput.stderr}
              </div>
            )}

            {!compilingFile && !terminalOutput?.stdout && !terminalOutput?.stderr && (
              <div className="text-slate-500 italic">
                (Program compiled and exited cleanly with no output)
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
