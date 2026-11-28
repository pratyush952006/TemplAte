import React, { useState } from 'react';
import {
  Layers,
  Lock,
  Mail,
  User,
  ArrowRight,
  Shield,
  KeyRound,
  CheckCircle2,
  Sparkles,
  Zap,
  Code2,
  Terminal,
  Braces
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

// Decorative code snippets around the auth card — kept safely within viewport
const CODE_DECORATIONS = [
  { code: 'bcrypt.hash(password, 12)', pos: 'top-20 left-4 rotate-[-5deg]', color: 'text-emerald-500/35' },
  { code: 'jwt.sign({ id }, SECRET)', pos: 'top-36 right-4 rotate-[4deg]', color: 'text-cyan-500/35' },
  { code: 'app.use(authMiddleware)', pos: 'bottom-28 left-4 rotate-[3deg]', color: 'text-violet-500/30' },
  { code: 'res.cookie("token", jwt)', pos: 'bottom-14 right-4 rotate-[-4deg]', color: 'text-amber-500/30' },
];

export default function AuthPage({ onAuthSuccess, onBackToChoices, initialIntent = 'customize' }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('signup'); // Default to signup so pre-registration leads into registration directly

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 1-Click quick fill demo credentials for seamless testing
  const handleQuickDemoFill = () => {
    setName('Alex Vance');
    setEmail('developer@template.dev');
    setPassword('TemplateDev123!');
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      if (onAuthSuccess) onAuthSuccess();
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      if (onAuthSuccess) onAuthSuccess();
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const res = await api.forgotPassword(email);
      setSuccessMsg(res.message || 'Reset code generated.');
      if (res.demoCode) {
        setResetCode(res.demoCode);
      }
      setMode('reset');
    } catch (err) {
      setError(err.message || 'Could not process forgot password request.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const res = await api.resetPassword({ email, resetCode, newPassword });
      setSuccessMsg(res.message || 'Password successfully updated.');
      setTimeout(() => {
        setMode('login');
        setPassword(newPassword);
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Floating code decorations around the auth card */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        {CODE_DECORATIONS.map((dec, i) => (
          <div
            key={i}
            className={`absolute ${dec.pos} animate-float-slow`}
            style={{ animationDelay: `${i * 1.5}s` }}
          >
            <div className="px-3 py-1.5 rounded-lg bg-slate-900/30 backdrop-blur-sm border border-slate-700/20">
              <code className={`text-[10px] font-mono ${dec.color}`}>{dec.code}</code>
            </div>
          </div>
        ))}
      </div>

      {/* Header & Brand */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
        <div className="inline-block mb-3">
          <img
            src="/logo.png"
            alt="templAte"
            className="h-28 sm:h-32 object-contain mx-auto rounded-xl p-2 bg-white border border-slate-200 shadow-md"
            draggable={false}
          />
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 tracking-wide uppercase">
          templ<span className="text-[#a3985d]">A</span>te
        </h1>
        <p className="mt-1 text-xs text-slate-600 font-medium">
          Your Code. Your Structure. Your Foundation.
        </p>
      </div>

      {/* Auth Card */}
      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Back to Choice portal button */}
        {onBackToChoices && (
          <div className="mb-4">
            <button
              type="button"
              onClick={onBackToChoices}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 bg-white/80 hover:bg-white border border-slate-200 px-3 py-1.5 rounded-full transition-all shadow-2xs"
            >
              <span>← Back to Portal Selection</span>
            </button>
          </div>
        )}

        <div className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl rounded-2xl p-6 sm:p-8 text-slate-900">
          {/* Selected Intent Banner */}
          <div className="mb-5 p-2.5 rounded-xl border flex items-center justify-between text-xs bg-slate-50 border-slate-200">
            <div className="flex items-center gap-2">
              {initialIntent === 'compiler' ? (
                <>
                  <div className="w-5 h-5 rounded-md bg-slate-950 text-emerald-400 flex items-center justify-center">
                    <Terminal className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Target Path:</span>{' '}
                    <span className="text-emerald-700 font-medium">Compiler & IDE</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-5 h-5 rounded-md bg-[#c2b97f] text-slate-950 flex items-center justify-center">
                    <Layers className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Target Path:</span>{' '}
                    <span className="text-[#807647] font-medium">Customize Template</span>
                  </div>
                </>
              )}
            </div>
            {onBackToChoices && (
              <button
                type="button"
                onClick={onBackToChoices}
                className="text-[11px] text-slate-500 hover:text-slate-900 underline"
              >
                Change
              </button>
            )}
          </div>

          {/* Tab Selector */}
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200 mb-6 text-xs">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                mode === 'login'
                  ? 'bg-[#c2b97f] text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                mode === 'signup'
                  ? 'bg-[#c2b97f] text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => { setMode('forgot'); setError(''); setSuccessMsg(''); }}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                mode === 'forgot' || mode === 'reset'
                  ? 'bg-[#c2b97f] text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Forgot
            </button>
          </div>

          {/* Quick Demo Helper */}
          <div className="mb-5 flex items-center justify-between p-2.5 rounded-lg bg-[#faf8f2] border border-[#c2b97f]/40 text-xs">
            <div className="flex items-center gap-2 text-[#807647] font-medium">
              <Zap className="w-3.5 h-3.5 text-[#a3985d]" />
              <span>Testing locally?</span>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="text-[11px] font-semibold text-[#807647] hover:text-[#605835] underline"
            >
              Quick Fill Demo Credentials
            </button>
          </div>

          {/* Feedback alerts */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs leading-relaxed">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-lg bg-[#faf8f2] border border-[#c2b97f]/50 text-[#807647] text-xs leading-relaxed flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#a3985d]" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* MODE: LOGIN */}
          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="developer@template.dev"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#807647] transition-all shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] text-[#807647] font-medium hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#807647] transition-all shadow-2xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-[#c2b97f] hover:bg-[#a3985d] text-slate-950 font-heading font-bold text-base tracking-wide uppercase transition-all flex items-center justify-center gap-2 shadow-md shadow-[#c2b97f]/20 active:scale-[0.98]"
              >
                {loading ? 'Authenticating...' : 'Sign In to templAte'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* MODE: SIGN UP */}
          {mode === 'signup' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Vance"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_10px_-3px_rgba(6,182,212,0.3)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_10px_-3px_rgba(6,182,212,0.3)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Create Password (min 6 characters)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_10px_-3px_rgba(6,182,212,0.3)] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 active:scale-[0.98]"
              >
                {loading ? 'Creating Account...' : 'Create Developer Account'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* MODE: FORGOT PASSWORD */}
          {mode === 'forgot' && (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Enter your registered email address and we'll generate a verification reset code.
              </p>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Registered Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:shadow-[0_0_10px_-3px_rgba(139,92,246,0.3)] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 active:scale-[0.98]"
              >
                {loading ? 'Generating Code...' : 'Request Reset Code'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="text-xs text-slate-400 hover:text-slate-200"
                >
                  Back to Sign In
                </button>
              </div>
            </form>
          )}

          {/* MODE: RESET PASSWORD */}
          {mode === 'reset' && (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Enter your 6-digit verification reset code and your new password.
              </p>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  6-Digit Reset Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    placeholder="e.g. 123456"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 font-mono text-xs focus:outline-none focus:border-violet-500 focus:shadow-[0_0_10px_-3px_rgba(139,92,246,0.3)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  New Password (min 6 characters)
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-xs focus:outline-none focus:border-violet-500 focus:shadow-[0_0_10px_-3px_rgba(139,92,246,0.3)] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 active:scale-[0.98]"
              >
                {loading ? 'Updating Password...' : 'Set New Password'}
              </button>
            </form>
          )}

          {/* Security details footer */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>JWT + BCrypt Encrypted</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Braces className="w-3.5 h-3.5 text-cyan-500/50" />
              <span>v1.0 3D Engine</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
