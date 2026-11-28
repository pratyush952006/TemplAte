import React, { useState, useEffect } from 'react';
import {
  History,
  Trash2,
  FolderGit2,
  Clock,
  ArrowRight,
  Download
} from 'lucide-react';
import { api } from '../services/api';

export default function HistoryPage({ onReGenerate }) {
  const [historyList, setHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const res = await api.getHistory();
      if (res.data) setHistoryList(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this history record?')) return;
    try {
      await api.deleteHistoryItem(id);
      setHistoryList(prev => prev.filter(item => (item.id !== id && item._id !== id)));
    } catch (err) {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <History className="w-6 h-6 text-emerald-400" />
            <span>Generation History</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Complete audit trail of projects assembled by the templAte engine for your account.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-500">Loading history...</div>
      ) : historyList.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800">
          <FolderGit2 className="w-10 h-10 text-slate-700 mx-auto mb-3" />
          <p className="text-sm font-semibold text-slate-300">No projects generated yet</p>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Your generation runs will automatically be recorded here so you can revisit them anytime.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 shadow-xl">
          <div className="divide-y divide-slate-800">
            {historyList.map(item => (
              <div
                key={item._id || item.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-800/30 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white font-mono">
                      {item.projectName}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                      {item.framework}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono hidden sm:inline">
                      {item.language}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {item.summary || `${item.framework} generation`}
                  </p>
                  <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                    <span>{item.fileCount || 0} files</span>
                    <span>•</span>
                    <span>{item.totalLines || 0} lines of code</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(item.createdAt).toLocaleString()}
                  </span>

                  <button
                    onClick={() => handleDelete(item._id || item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-400 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onReGenerate(item)}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-semibold text-xs transition-colors flex items-center gap-1"
                  >
                    <span>Load & Customize</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
