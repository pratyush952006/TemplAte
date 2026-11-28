import React, { useState } from 'react';
import {
  Check,
  AlertTriangle,
  Layers,
  Server,
  Cloud,
  Layout,
  ShieldCheck,
  CheckSquare,
  Square
} from 'lucide-react';

export default function ComponentSelector({
  components = [],
  selectedIds = [],
  onToggleComponent,
  onSelectAllCompatible,
  onClearAll,
  currentFrameworkId = 'express',
  currentFrameworkName = 'Node.js Express'
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchFilter, setSearchFilter] = useState('');

  const categories = ['All', 'Backend', 'Services', 'Frontend'];

  const filteredComponents = components.filter(comp => {
    const matchesCategory = activeCategory === 'All' || comp.category === activeCategory;
    const matchesSearch =
      comp.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4">
      {/* Top Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Modular Component Library
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Select reusable modules. Compatibility with <span className="text-emerald-400 font-medium">{currentFrameworkName}</span> is enforced.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={onSelectAllCompatible}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            Select All
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Category Tabs & Quick Filter */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeCategory === cat
                  ? 'bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Filter components..."
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
          className="px-3 py-1 text-xs rounded-lg bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 w-44"
        />
      </div>

      {/* Component Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
        {filteredComponents.map(comp => {
          const isCompatible = comp.supportedFrameworks.includes(currentFrameworkId);
          const isSelected = selectedIds.includes(comp.id);

          return (
            <div
              key={comp.id}
              onClick={() => {
                if (isCompatible) {
                  onToggleComponent(comp.id);
                }
              }}
              className={`p-3 rounded-xl border text-xs transition-all select-none ${
                !isCompatible
                  ? 'bg-slate-950/40 border-slate-800/40 opacity-50 cursor-not-allowed'
                  : isSelected
                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-sm shadow-emerald-500/10 cursor-pointer'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 cursor-pointer'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">
                    {isCompatible ? (
                      isSelected ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-500" />
                      )
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500/70" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${isSelected ? 'text-emerald-300' : 'text-slate-200'}`}>
                        {comp.name}
                      </span>
                      <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[10px] text-slate-400">
                        {comp.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {comp.description}
                    </p>
                  </div>
                </div>

                {!isCompatible && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 whitespace-nowrap">
                    Incompatible
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
