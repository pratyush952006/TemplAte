import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Cpu,
  GitBranch,
  FileCode,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function AIRoadmapModal({ isOpen, onClose }) {
  const [selectedExample, setSelectedExample] = useState(0);

  if (!isOpen) return null;

  const examples = [
    {
      prompt: 'Add Google OAuth to my existing Express backend.',
      targetFiles: ['src/routes/authRoutes.js', 'src/controllers/authController.js', '.env.example'],
      action: 'AST Code Injection & Middleware Patching',
      diffSnippet: `+ router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));\n+ router.get('/google/callback', passport.authenticate('google'), authController.oauthCallback);`
    },
    {
      prompt: 'Add Redis caching layer to user profile queries.',
      targetFiles: ['src/services/redisService.js', 'src/controllers/userController.js'],
      action: 'Service Layer Extension without rewriting existing MongoDB models',
      diffSnippet: `+ const cachedUser = await redisClient.get(\`user:\${req.user.id}\`);\n+ if (cachedUser) return res.json({ success: true, data: JSON.parse(cachedUser) });`
    },
    {
      prompt: 'Convert existing Flask REST routes to asynchronous endpoints with Celery task queues.',
      targetFiles: ['app/tasks.py', 'app/routes/user_routes.py'],
      action: 'Non-destructive asynchronous refactor',
      diffSnippet: `+ @celery.task\n+ def send_welcome_email_async(email):\n+     email_service.send(to=email, template="welcome")`
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 text-slate-200 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">Phase 2: Personal AI Assistant Architecture</h2>
                <span className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold">
                  Preview & Roadmap
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Decoupled from Phase 1 rule-based engine. Non-destructive AST modifications.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-6">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold mb-1">
              <Cpu className="w-4 h-4" />
              <span>AST-Aware Modeler</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Parses existing project syntax trees rather than overwriting whole files or hallucinating structure.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold mb-1">
              <GitBranch className="w-4 h-4" />
              <span>Contextual Refactoring</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Modifies only relevant routes, controllers, or service decorators, preserving developer custom code.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Deterministic Separation</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Phase 1 rule-based generation remains 100% stable, offline, free, and completely independent of AI APIs.
            </p>
          </div>
        </div>

        {/* Interactive Simulation Sandbox */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
            <span>Try AI Modification Scenarios (Simulated preview)</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {examples.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedExample(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs text-left transition-all ${
                  selectedExample === idx
                    ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/50 font-medium'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                Prompt #{idx + 1}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-400">User Request:</span>
              <span className="text-indigo-300 font-mono">"{examples[selectedExample].prompt}"</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                <span className="text-[11px] text-slate-500 block">Identified Target Files:</span>
                <div className="mt-1 space-y-1">
                  {examples[selectedExample].targetFiles.map((f, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
                      <FileCode className="w-3 h-3 text-indigo-400" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80">
                <span className="text-[11px] text-slate-500 block">Planned Strategy:</span>
                <span className="text-slate-300 font-medium mt-1 block">
                  {examples[selectedExample].action}
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] text-slate-500 block mb-1">Generated Differential Patch (No full overwrite):</span>
              <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 font-mono text-[11px] text-emerald-400 whitespace-pre-wrap leading-relaxed">
                {examples[selectedExample].diffSnippet}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-5 border-t border-slate-800 mt-6">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors"
          >
            Close Roadmap
          </button>
        </div>
      </div>
    </div>
  );
}
