import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Layers,
  Terminal,
  Database,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  Zap,
  ArrowRight,
  Shield,
  Sliders,
  HelpCircle
} from 'lucide-react';
import { api } from '../services/api';
import ComponentSelector from '../components/ComponentSelector';

export default function GeneratorPage({
  catalog,
  initialConfig,
  onGenerationComplete
}) {
  const [requirementsPrompt, setRequirementsPrompt] = useState(
    initialConfig?.requirements || ''
  );
  const [projectName, setProjectName] = useState(
    initialConfig?.projectName || 'my-awesome-backend'
  );
  const [selectedLanguage, setSelectedLanguage] = useState(
    initialConfig?.language || 'javascript'
  );
  const [selectedFramework, setSelectedFramework] = useState(
    initialConfig?.framework || 'express'
  );
  const [selectedDatabase, setSelectedDatabase] = useState(
    initialConfig?.database || 'mongodb'
  );
  const [selectedComponents, setSelectedComponents] = useState(
    initialConfig?.components || [
      'user-model',
      'auth-controller',
      'jwt-middleware',
      'user-controller',
      'error-handler',
      'database-connection',
      'api-routes',
      'cloudinary-service',
      'security-headers',
      'docker-setup'
    ]
  );

  const [parsing, setParsing] = useState(false);
  const [parsedMeta, setParsedMeta] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [compatWarnings, setCompatWarnings] = useState([]);

  // Sync state whenever initialConfig changes (e.g. from preset click on dashboard)
  useEffect(() => {
    if (initialConfig) {
      if (initialConfig.requirements !== undefined) setRequirementsPrompt(initialConfig.requirements);
      if (initialConfig.projectName) setProjectName(initialConfig.projectName);
      if (initialConfig.language) setSelectedLanguage(initialConfig.language);
      if (initialConfig.framework) setSelectedFramework(initialConfig.framework);
      if (initialConfig.database) setSelectedDatabase(initialConfig.database);
      if (initialConfig.components) setSelectedComponents(initialConfig.components);
    }
  }, [initialConfig]);

  // When language changes, auto-select a compatible framework
  const availableFrameworks = (catalog?.frameworks || []).filter(
    f => f.language === selectedLanguage
  );

  useEffect(() => {
    if (availableFrameworks.length > 0) {
      const isCurrentValid = availableFrameworks.some(f => f.id === selectedFramework);
      if (!isCurrentValid) {
        setSelectedFramework(availableFrameworks[0].id);
      }
    }
  }, [selectedLanguage]);

  // Check compatibility whenever framework or components change
  useEffect(() => {
    if (catalog?.components) {
      const warnings = [];
      for (const compId of selectedComponents) {
        const comp = catalog.components.find(c => c.id === compId);
        if (comp && !comp.supportedFrameworks.includes(selectedFramework)) {
          warnings.push(`"${comp.name}" is incompatible with ${selectedFramework} and will be skipped.`);
        }
      }
      setCompatWarnings(warnings);
    }
  }, [selectedFramework, selectedComponents, catalog]);

  // Analyze natural language requirement prompt
  const handleAnalyzePrompt = async () => {
    if (!requirementsPrompt.trim()) return;
    setParsing(true);
    setError('');
    try {
      const res = await api.parseRequirements(requirementsPrompt);
      if (res.success && res.data) {
        const d = res.data;
        setParsedMeta(d);
        if (d.language) setSelectedLanguage(d.language);
        if (d.framework) setSelectedFramework(d.framework);
        if (d.database) setSelectedDatabase(d.database);
        if (d.components && d.components.length > 0) {
          setSelectedComponents(d.components);
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to parse requirements.');
    } finally {
      setParsing(false);
    }
  };

  const handleToggleComponent = (compId) => {
    setSelectedComponents(prev =>
      prev.includes(compId) ? prev.filter(id => id !== compId) : [...prev, compId]
    );
  };

  const handleSelectAllCompatible = () => {
    const compatible = (catalog?.components || [])
      .filter(c => c.supportedFrameworks.includes(selectedFramework))
      .map(c => c.id);
    setSelectedComponents(compatible);
  };

  const handleClearAll = () => {
    setSelectedComponents([]);
  };

  const handleGenerate = async () => {
    setError('');
    setGenerating(true);
    try {
      const payload = {
        projectName: projectName.trim() || 'template-app',
        language: selectedLanguage,
        framework: selectedFramework,
        database: selectedDatabase,
        components: selectedComponents,
        requirements: requirementsPrompt
      };

      const result = await api.generateProject(payload);
      if (result.success) {
        onGenerationComplete(result);
      } else {
        setError(result.error || 'Generation failed.');
      }
    } catch (err) {
      setError(err.message || 'Error executing generation engine.');
    } finally {
      setGenerating(false);
    }
  };

  const currentFrameworkMeta = catalog?.frameworks?.find(f => f.id === selectedFramework);

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white flex items-center gap-2 uppercase tracking-wide">
            <Sliders className="w-7 h-7 text-emerald-400" />
            <span>Universal Code Template Generator</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Specify requirements, choose your stack, customize modular components, and generate clean codebases.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 active:scale-95"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>{generating ? 'Assembling Codebase...' : 'Generate Project Code'}</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block">Generation Engine Warning</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* 1. Natural Language Requirement Prompt Bar */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-slate-200 flex items-center gap-2">
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>Describe What You Want to Build (Rule-based Intent Parser)</span>
          </label>
          <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
            Phase 1: Deterministic Matching
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={requirementsPrompt}
            onChange={(e) => setRequirementsPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAnalyzePrompt()}
            placeholder="e.g. Create a Node.js backend using MVC architecture with Cloudinary and MongoDB"
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
          />
          <button
            type="button"
            onClick={handleAnalyzePrompt}
            disabled={parsing || !requirementsPrompt.trim()}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{parsing ? 'Parsing Rules...' : 'Apply Requirements'}</span>
          </button>
        </div>

        {/* Quick prompt suggestions */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] text-slate-500 mr-1">Quick Suggestions:</span>
          {[
            'Node.js backend with MVC and Cloudinary',
            'Python Flask REST API with PyMongo',
            'React authentication frontend with Tailwind',
            'C++ competitive programming template'
          ].map(p => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setRequirementsPrompt(p);
                // Trigger parse immediately
                api.parseRequirements(p).then(res => {
                  if (res.data) {
                    setParsedMeta(res.data);
                    if (res.data.language) setSelectedLanguage(res.data.language);
                    if (res.data.framework) setSelectedFramework(res.data.framework);
                    if (res.data.database) setSelectedDatabase(res.data.database);
                    if (res.data.components?.length) setSelectedComponents(res.data.components);
                  }
                });
              }}
              className="px-2 py-0.5 rounded-md bg-slate-950 hover:bg-slate-800 text-[10px] text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Matched rules summary badge */}
        {parsedMeta?.matchedRules && parsedMeta.matchedRules.length > 0 && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 space-y-1">
            <span className="font-semibold block text-[11px]">Rule Matches Detected:</span>
            <ul className="list-disc list-inside text-[11px] space-y-0.5 text-emerald-400/90">
              {parsedMeta.matchedRules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* 2. Core Architecture & Stack Settings */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Project Name */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Project Directory Name</label>
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Programming Language */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Programming Language</label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            {(catalog?.languages || []).map(lang => (
              <option key={lang.id} value={lang.id}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Framework & Architecture */}
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">Framework Architecture</label>
          <select
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
          >
            {availableFrameworks.map(fw => (
              <option key={fw.id} value={fw.id}>
                {fw.name} ({fw.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Database Selector */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
        <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
          <Database className="w-4 h-4 text-emerald-400" />
          <span>Database Integration</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {(catalog?.databases || []).map(db => (
            <button
              key={db.id}
              type="button"
              onClick={() => setSelectedDatabase(db.id)}
              className={`p-2.5 rounded-lg border text-xs font-medium transition-all text-center ${
                selectedDatabase === db.id
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                  : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {db.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Section 5 & 6 Modular Component Library */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
        <ComponentSelector
          components={catalog?.components || []}
          selectedIds={selectedComponents}
          onToggleComponent={handleToggleComponent}
          onSelectAllCompatible={handleSelectAllCompatible}
          onClearAll={handleClearAll}
          currentFrameworkId={selectedFramework}
          currentFrameworkName={currentFrameworkMeta?.name || selectedFramework}
        />
      </div>

      {/* Compatibility warning box if any */}
      {compatWarnings.length > 0 && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300 space-y-1">
          <div className="font-semibold flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Compatibility Notice</span>
          </div>
          <ul className="list-disc list-inside text-[11px] text-amber-400/90 space-y-0.5">
            {compatWarnings.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Bottom Action Footer */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400">
          Target: <span className="font-mono text-emerald-400 font-semibold">{projectName}</span> • {selectedFramework} • {selectedComponents.length} components selected
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 active:scale-95"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>{generating ? 'Generating Project Structure...' : 'Generate Project Code'}</span>
        </button>
      </div>
    </div>
  );
}
