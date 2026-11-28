import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Trash2,
  Play,
  Layers,
  Clock,
  ArrowRight
} from 'lucide-react';
import { api } from '../services/api';

export default function SavedTemplatesPage({ onLaunchTemplate }) {
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = async () => {
    setLoading(true);
    try {
      const res = await api.getSavedTemplates();
      if (res.data) setSavedList(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSaved();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Remove this saved template?')) return;
    try {
      await api.deleteSavedTemplate(id);
      setSavedList(prev => prev.filter(item => (item.id !== id && item._id !== id)));
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-emerald-400" />
            <span>Saved Template Configurations</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Access and re-generate your favorited stack configurations with 1-click.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500">Loading saved templates...</div>
      ) : savedList.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800">
          <Bookmark className="w-10 h-10 text-slate-700 mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-300">No saved templates yet</p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            When you preview a generated project in the Code Explorer, click "Save to Favorites" to store your favorite configuration.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedList.map(item => (
            <div
              key={item._id || item.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-sm text-white font-mono">{item.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                    {item.framework}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {item.description || 'Custom template configuration'}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400 font-mono">
                    {item.language}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400 font-mono">
                    DB: {item.database}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-950 text-[10px] text-slate-400 font-mono">
                    {item.components?.length || 0} modules
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(item._id || item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
                    title="Remove from favorites"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onLaunchTemplate(item)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>Launch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
