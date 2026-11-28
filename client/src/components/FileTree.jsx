import React, { useState } from 'react';
import {
  Folder,
  FolderOpen,
  FolderGit2,
  FileCode,
  FileText,
  FileJson,
  FileCode2,
  FileBadge,
  Terminal,
  Settings,
  Shield,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

function getFileIcon(fileName) {
  if (!fileName) return <FileCode className="w-4 h-4 text-slate-400" />;
  const ext = fileName.split('.').pop().toLowerCase();

  if (fileName.startsWith('.env')) {
    return <Settings className="w-4 h-4 text-purple-400" />;
  }
  if (fileName === 'Dockerfile' || fileName.includes('docker-compose')) {
    return <Shield className="w-4 h-4 text-sky-400" />;
  }
  if (ext === 'js' || ext === 'jsx') {
    return <FileCode2 className="w-4 h-4 text-amber-400" />;
  }
  if (ext === 'ts' || ext === 'tsx') {
    return <FileCode2 className="w-4 h-4 text-blue-400" />;
  }
  if (ext === 'py') {
    return <Terminal className="w-4 h-4 text-emerald-400" />;
  }
  if (ext === 'json') {
    return <FileJson className="w-4 h-4 text-yellow-500" />;
  }
  if (ext === 'md') {
    return <FileText className="w-4 h-4 text-blue-300" />;
  }
  if (ext === 'cpp' || ext === 'hpp' || ext === 'h') {
    return <FileCode className="w-4 h-4 text-cyan-400" />;
  }
  if (ext === 'go') {
    return <FileCode className="w-4 h-4 text-sky-300" />;
  }
  if (ext === 'java') {
    return <FileBadge className="w-4 h-4 text-orange-400" />;
  }

  return <FileCode className="w-4 h-4 text-slate-400" />;
}

function TreeNode({ node, activeFilePath, onSelectFile, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!node) return null;

  if (node.type === 'folder') {
    return (
      <div>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-800/60 cursor-pointer text-slate-300 hover:text-white transition-colors select-none text-xs"
          style={{ paddingLeft: `${depth * 14 + 8}px` }}
        >
          {isOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
          )}
          {isOpen ? (
            <FolderOpen className="w-4 h-4 text-amber-400/90 flex-shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-400/80 flex-shrink-0" />
          )}
          <span className="font-medium tracking-tight truncate">{node.name || 'folder'}</span>
        </div>

        {isOpen && node.children && (
          <div>
            {node.children.map((child, idx) => (
              <TreeNode
                key={child.path || `${child.name}-${idx}`}
                node={child}
                activeFilePath={activeFilePath}
                onSelectFile={onSelectFile}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const isSelected = activeFilePath === node.path;

  return (
    <div
      onClick={() => onSelectFile(node.path)}
      className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded cursor-pointer transition-colors text-xs select-none ${
        isSelected
          ? 'bg-emerald-500/15 text-emerald-300 font-semibold border-l-2 border-emerald-400'
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
      }`}
      style={{ paddingLeft: `${depth * 14 + 18}px` }}
    >
      <div className="flex items-center gap-1.5 truncate">
        {getFileIcon(node.name)}
        <span className="truncate">{node.name}</span>
      </div>
      {node.size > 0 && (
        <span className="text-[10px] text-slate-500 font-mono">
          {node.size < 1024 ? `${node.size}B` : `${(node.size / 1024).toFixed(1)}K`}
        </span>
      )}
    </div>
  );
}

export default function FileTree({ tree = [], activeFilePath, onSelectFile, projectName }) {
  return (
    <div className="h-full flex flex-col bg-[#090d16] border-r border-slate-800 select-none">
      <div className="p-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Explorer
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
          {projectName || 'project'}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-2 px-1">
        {tree && tree.length > 0 ? (
          tree.map((node, idx) => (
            <TreeNode
              key={node.path || `${node.name}-${idx}`}
              node={node}
              activeFilePath={activeFilePath}
              onSelectFile={onSelectFile}
              depth={0}
            />
          ))
        ) : (
          <div className="p-4 text-center text-xs text-slate-500">
            No files generated yet
          </div>
        )}
      </div>
    </div>
  );
}
