import React, { useState, useRef } from 'react';
import {
  Copy,
  Check,
  Download,
  FileCode,
  Code2,
  Pencil,
  Eye,
  RotateCcw
} from 'lucide-react';

export default function CodeViewer({
  file,
  onDownloadFile,
  onUpdateFileContent,
  isEdited = false,
  onRevertFile
}) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('code'); // 'code' | 'preview'
  const [isEditing, setIsEditing] = useState(false);
  const textareaRef = useRef(null);

  if (!file) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 bg-[#0b0f19]">
        <Code2 className="w-12 h-12 mb-3 text-slate-700" />
        <p className="text-sm font-medium">Select a file from the explorer to preview or edit</p>
        <p className="text-xs text-slate-600 mt-1">
          Explore complete skeleton files, type directly into code, or customize via chat
        </p>
      </div>
    );
  }

  const content = file.content || '';
  const lines = content.split('\n');
  const isMarkdown = file.path.endsWith('.md');

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (onDownloadFile) {
      onDownloadFile(file);
    } else {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.path.split('/').pop();
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = content.substring(0, start) + '  ' + content.substring(end);
      if (onUpdateFileContent) {
        onUpdateFileContent(file.path, updated);
      }
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0b0f19] text-slate-200">
      {/* Top File Bar */}
      <div className="h-11 px-4 border-b border-slate-800 bg-[#090d16] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 truncate min-w-0">
          <FileCode className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
          <span className="font-mono text-slate-300 truncate">{file.path}</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-800/80 text-[10px] text-slate-400 font-mono flex-shrink-0">
            {file.language || 'text'}
          </span>
          {isEdited && (
            <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-[10px] text-amber-300 font-mono flex-shrink-0">
              Edited
            </span>
          )}
          <span className="text-[11px] text-slate-500 font-mono hidden sm:inline flex-shrink-0">
            {lines.length} lines • {(content.length / 1024).toFixed(1)} KB
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          {/* Edit Mode Toggle */}
          {onUpdateFileContent && (
            <button
              onClick={() => {
                setViewMode('code');
                setIsEditing(!isEditing);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded font-medium transition-colors ${
                isEditing
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm shadow-emerald-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/60'
              }`}
              title={isEditing ? 'Switch to read view' : 'Type directly into this file'}
            >
              {isEditing ? (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Pencil className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Edit Code</span>
                </>
              )}
            </button>
          )}

          {isEdited && onRevertFile && (
            <button
              onClick={() => onRevertFile(file.path)}
              className="flex items-center gap-1 px-2 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 transition-colors"
              title="Revert file to original generated content"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">Revert</span>
            </button>
          )}

          {isMarkdown && !isEditing && (
            <div className="flex items-center rounded-md bg-slate-900 border border-slate-800 p-0.5">
              <button
                onClick={() => setViewMode('code')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  viewMode === 'code' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Code
              </button>
              <button
                onClick={() => setViewMode('preview')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  viewMode === 'preview' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Preview
              </button>
            </div>
          )}

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-medium">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Download this single file"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Download</span>
          </button>
        </div>
      </div>

      {/* Editor Content */}
      <div className="flex-1 overflow-auto code-font text-xs leading-5 relative">
        {viewMode === 'preview' && isMarkdown && !isEditing ? (
          <div className="p-6 max-w-4xl prose prose-invert font-sans">
            <pre className="p-4 rounded-lg bg-slate-900 border border-slate-800 whitespace-pre-wrap font-mono text-xs">
              {content}
            </pre>
          </div>
        ) : isEditing ? (
          <div className="flex min-h-full">
            {/* Synchronized Line Numbers */}
            <div className="select-none py-3 px-3 text-right text-slate-600 bg-[#090d16]/70 border-r border-slate-800/80 font-mono text-[11px] min-w-[44px]">
              {lines.map((_, i) => (
                <div key={i} className="leading-5">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Live Editable Textarea */}
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => onUpdateFileContent && onUpdateFileContent(file.path, e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              aria-label={`Code editor for ${file.path}`}
              className="flex-1 w-full min-h-full py-3 px-4 bg-transparent text-slate-100 font-mono text-xs leading-5 resize-none focus:outline-none selection:bg-emerald-500/30 whitespace-pre overflow-x-auto"
              style={{ tabSize: 2 }}
            />
          </div>
        ) : (
          <div
            className="flex min-w-full cursor-text"
            onDoubleClick={() => onUpdateFileContent && setIsEditing(true)}
            title={onUpdateFileContent ? 'Double-click or click Edit Code to type' : undefined}
          >
            {/* Line Numbers */}
            <div className="select-none py-3 px-3 text-right text-slate-600 bg-[#090d16]/50 border-r border-slate-800/80 font-mono text-[11px] min-w-[44px]">
              {lines.map((_, i) => (
                <div key={i} className="leading-5">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Code lines */}
            <pre className="flex-1 py-3 px-4 text-slate-300 overflow-x-auto selection:bg-emerald-500/20">
              <code>
                {lines.map((line, i) => (
                  <div key={i} className="leading-5 hover:bg-slate-800/20 -mx-4 px-4">
                    {line || '\n'}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
