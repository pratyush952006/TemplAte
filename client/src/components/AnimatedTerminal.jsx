import React, { useState, useEffect, useRef } from 'react';

const TERMINAL_SEQUENCES = [
  {
    prompt: '$ template generate --stack node-express --arch mvc',
    output: [
      '\u001b[32m✓\u001b[0m Scaffolding Node.js Express MVC project...',
      '\u001b[32m✓\u001b[0m Creating models/User.js',
      '\u001b[32m✓\u001b[0m Creating controllers/authController.js',
      '\u001b[32m✓\u001b[0m Creating middleware/auth.js',
      '\u001b[32m✓\u001b[0m Creating routes/userRoutes.js',
      '\u001b[32m✓\u001b[0m Adding Cloudinary service integration',
      '\u001b[32m✓\u001b[0m Generating package.json with 12 dependencies',
      '\u001b[32m✓\u001b[0m Project ready! 18 files generated in 0.3s',
    ],
    color: 'text-emerald-400',
  },
  {
    prompt: '$ template generate --stack python-flask --api rest',
    output: [
      '\u001b[32m✓\u001b[0m Initializing Flask application factory...',
      '\u001b[32m✓\u001b[0m Creating app/__init__.py with create_app()',
      '\u001b[32m✓\u001b[0m Creating models/user.py',
      '\u001b[32m✓\u001b[0m Creating routes/auth_routes.py',
      '\u001b[32m✓\u001b[0m Adding PyMongo database config',
      '\u001b[32m✓\u001b[0m Generating requirements.txt',
      '\u001b[32m✓\u001b[0m Project ready! 13 files generated in 0.2s',
    ],
    color: 'text-cyan-400',
  },
  {
    prompt: '$ template generate --stack react-vite --auth jwt',
    output: [
      '\u001b[32m✓\u001b[0m Creating React 18 + Vite project...',
      '\u001b[32m✓\u001b[0m Configuring Tailwind CSS v3',
      '\u001b[32m✓\u001b[0m Creating AuthContext with JWT persistence',
      '\u001b[32m✓\u001b[0m Creating ProtectedRoute component',
      '\u001b[32m✓\u001b[0m Adding API service with interceptors',
      '\u001b[32m✓\u001b[0m Project ready! 15 files generated in 0.2s',
    ],
    color: 'text-violet-400',
  },
];

// Strip ANSI codes for display (we use CSS colors instead)
function stripAnsi(str) {
  return str.replace(/\u001b\[\d+m/g, '');
}

export default function AnimatedTerminal() {
  const [seqIdx, setSeqIdx] = useState(0);
  const [lines, setLines] = useState([]);
  const [currentChar, setCurrentChar] = useState(0);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'output' | 'pause'
  const [outputIdx, setOutputIdx] = useState(0);
  const containerRef = useRef(null);

  const seq = TERMINAL_SEQUENCES[seqIdx];

  useEffect(() => {
    let timer;

    if (phase === 'typing') {
      if (currentChar < seq.prompt.length) {
        timer = setTimeout(() => setCurrentChar((c) => c + 1), 28 + Math.random() * 25);
      } else {
        timer = setTimeout(() => {
          setPhase('output');
          setOutputIdx(0);
        }, 400);
      }
    } else if (phase === 'output') {
      if (outputIdx < seq.output.length) {
        timer = setTimeout(() => {
          setLines((prev) => [...prev, stripAnsi(seq.output[outputIdx])]);
          setOutputIdx((i) => i + 1);
        }, 180 + Math.random() * 120);
      } else {
        timer = setTimeout(() => setPhase('pause'), 2200);
      }
    } else if (phase === 'pause') {
      timer = setTimeout(() => {
        setSeqIdx((i) => (i + 1) % TERMINAL_SEQUENCES.length);
        setLines([]);
        setCurrentChar(0);
        setPhase('typing');
        setOutputIdx(0);
      }, 600);
    }

    return () => clearTimeout(timer);
  }, [phase, currentChar, outputIdx, seqIdx, seq]);

  // Auto-scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines, currentChar]);

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl shadow-black/40 bg-[#0a0e1a]/95 backdrop-blur-xl">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/80">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-[10px] font-mono text-slate-500 ml-2">
          templAte — Live Generation Preview
        </span>
        <div className="flex-1" />
        <span className="text-[9px] font-mono text-emerald-500/60 animate-pulse">● LIVE</span>
      </div>

      {/* Terminal body */}
      <div ref={containerRef} className="p-4 h-[200px] overflow-y-auto font-mono text-xs space-y-1 scrollbar-thin">
        {/* Typing prompt line */}
        <div className="flex items-start">
          <span className={`${seq.color} font-bold`}>
            {seq.prompt.slice(0, currentChar)}
          </span>
          {phase === 'typing' && (
            <span className="inline-block w-[7px] h-[14px] bg-emerald-400 animate-terminal-cursor ml-0.5" />
          )}
        </div>

        {/* Output lines */}
        {lines.map((line, i) => (
          <div
            key={`${seqIdx}-${i}`}
            className="text-slate-300 animate-in fade-in slide-in-from-left-2 duration-200"
          >
            <span className="text-emerald-400">✓</span>{' '}
            {line.replace('✓ ', '')}
          </div>
        ))}
      </div>
    </div>
  );
}
