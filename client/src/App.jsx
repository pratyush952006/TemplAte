import React, { useState, useEffect, Component } from 'react';
import { Layers, Loader2, AlertTriangle, RotateCcw } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { api } from './services/api';
import Navbar from './components/Navbar';
import OnboardingChoicePage from './pages/OnboardingChoicePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import GeneratorPage from './pages/GeneratorPage';
import PreviewPage from './pages/PreviewPage';
import SavedTemplatesPage from './pages/SavedTemplatesPage';
import HistoryPage from './pages/HistoryPage';
import CompilerPage from './pages/CompilerPage';
import ProfileModal from './components/ProfileModal';
import AIRoadmapModal from './components/AIRoadmapModal';
import CosmicKnowledgeBackground from './components/CosmicKnowledgeBackground';
import FloatingCodeBlocks from './components/FloatingCodeBlocks';
import BracketDecorators from './components/BracketDecorators';
import SplashScreen from './components/SplashScreen';
import CustomizerChatbot from './components/CustomizerChatbot';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060814] flex flex-col items-center justify-center p-6 text-center text-slate-300">
          <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 mb-4">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-white mb-2">Something went wrong</h2>
          <p className="text-xs text-slate-400 max-w-md mb-4 font-mono">
            {this.state.error?.message || 'An unexpected render error occurred.'}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              window.location.reload();
            }}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reload Application</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const { user, isAuthenticated, loading } = useAuth();

  const [showSplash, setShowSplash] = useState(() => {
    // Only show splash on first visit per session
    if (typeof sessionStorage !== 'undefined') {
      const seen = sessionStorage.getItem('templateSplashSeen');
      if (!seen) {
        sessionStorage.setItem('templateSplashSeen', '1');
        return true;
      }
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [preAuthView, setPreAuthView] = useState('choice'); // 'choice' | 'auth' | 'guest_compiler'
  const [chosenIntent, setChosenIntent] = useState('customize'); // 'compiler' | 'customize'
  const [catalog, setCatalog] = useState(null);
  const [currentProject, setCurrentProject] = useState(null);
  const [activeFilePath, setActiveFilePath] = useState('');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [generatorConfig, setGeneratorConfig] = useState(null);

  // Modals
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRoadmapOpen, setIsRoadmapOpen] = useState(false);

  // Fetch engine catalog on load
  useEffect(() => {
    async function loadCatalog() {
      try {
        const res = await api.getCatalog();
        if (res.success) {
          setCatalog(res);
        }
      } catch (err) {
        console.error('Failed to load catalog:', err);
      }
    }
    loadCatalog();
  }, []);

  // Keyboard shortcut '/' to trigger search or focus
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setActiveTab('dashboard');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Loading screen while verifying JWT session on refresh
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-slate-800 relative">
        <CosmicKnowledgeBackground />
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white shadow-2xl animate-pulse mb-4">
            <Layers className="w-7 h-7" />
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-700">
            <Loader2 className="w-4 h-4 animate-spin text-slate-800" />
            <span>Initializing 3D Engine & Session...</span>
          </div>
        </div>
      </div>
    );
  }

  // Pre-Authentication Guard: Choice Portal vs Auth vs Guest Compiler
  if (!isAuthenticated) {
    // Mode A: Guest compiler sandbox directly from landing portal
    if (preAuthView === 'guest_compiler') {
      return (
        <div className="relative min-h-screen bg-white text-slate-900 flex flex-col">
          <CosmicKnowledgeBackground />
          <div className="relative z-10 border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPreAuthView('choice')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
              >
                ← Back to Portal Choice
              </button>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-slate-900">templAte Compiler</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold uppercase">
                  Guest Mode
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setChosenIntent('compiler');
                  setPreAuthView('auth');
                }}
                className="text-xs font-heading font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-1.5 rounded-lg transition-all"
              >
                Register / Sign In
              </button>
            </div>
          </div>
          <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6">
            <CompilerPage
              activeProject={null}
              onNavigate={(tab) => {
                if (tab === 'dashboard' || tab === 'generator') {
                  setChosenIntent('customize');
                  setPreAuthView('auth');
                }
              }}
            />
          </div>
        </div>
      );
    }

    // Mode B: Choice portal asking Compiler vs Customize Template
    if (preAuthView === 'choice') {
      return (
        <div className="relative min-h-screen bg-white text-slate-900">
          <CosmicKnowledgeBackground />
          <FloatingCodeBlocks />
          <BracketDecorators />
          <OnboardingChoicePage
            onSelectCompiler={() => {
              setChosenIntent('compiler');
              setPreAuthView('auth');
            }}
            onSelectCustomize={() => {
              setChosenIntent('customize');
              setPreAuthView('auth');
            }}
            onDirectGuestCompiler={() => {
              setPreAuthView('guest_compiler');
            }}
          />
        </div>
      );
    }

    // Mode C: Auth registration / login page with path badge and back button
    return (
      <div className="relative min-h-screen bg-white text-slate-900">
        <CosmicKnowledgeBackground />
        <FloatingCodeBlocks />
        <BracketDecorators />
        <div className="relative z-10">
          <AuthPage
            initialIntent={chosenIntent}
            onBackToChoices={() => setPreAuthView('choice')}
            onAuthSuccess={() => {
              setActiveTab(chosenIntent === 'compiler' ? 'compiler' : 'dashboard');
            }}
          />
        </div>
      </div>
    );
  }

  // Handlers
  const handleSelectPreset = async (preset) => {
    try {
      // Resolve preset details from catalog if available
      const matched = catalog?.presets?.find(p => p.id === preset.id) || preset;

      const frameworkId = matched.framework || (
        preset.id === 'demo-python-flask' ? 'flask' :
        preset.id === 'demo-react-vite' ? 'react-vite' :
        preset.id === 'demo-go-gin' ? 'gin' :
        preset.id === 'demo-cpp-cp' ? 'cpp-cp' :
        preset.id === 'demo-spring-boot' ? 'spring-boot' : 'express'
      );

      const languageId = matched.language || (
        preset.id.includes('python') ? 'python' :
        preset.id.includes('go') ? 'go' :
        preset.id.includes('cpp') ? 'cpp' :
        preset.id.includes('spring') ? 'java' : 'javascript'
      );

      const databaseId = matched.database || (
        frameworkId === 'react-vite' || frameworkId === 'cpp-cp' ? 'none' :
        frameworkId === 'gin' || frameworkId === 'spring-boot' ? 'postgresql' : 'mongodb'
      );

      const payload = {
        projectName: matched.name
          ? matched.name.toLowerCase().replace(/[^a-z0-9]/g, '-')
          : (preset.id === 'demo-python-flask' ? 'my-flask-api' : 'my-express-backend'),
        language: languageId,
        framework: frameworkId,
        database: databaseId,
        components: matched.components && matched.components.length > 0
          ? matched.components
          : ['user-model', 'auth-controller', 'jwt-middleware', 'error-handler', 'docker-setup'],
        requirements: matched.description || ''
      };

      setGeneratorConfig(payload);

      // Directly generate the template and open Code Explorer (Preview)
      const res = await api.generateProject(payload);
      if (res && res.success) {
        handleGenerationComplete(res);
      } else {
        setActiveTab('generator');
      }
    } catch (err) {
      console.error('Launch template error:', err);
      setActiveTab('generator');
    }
  };

  const handleStartGenerator = (opts = {}) => {
    setGeneratorConfig(prev => ({
      ...prev,
      ...opts
    }));
    setActiveTab('generator');
  };

  const handleGenerationComplete = (generatedProject) => {
    setCurrentProject(generatedProject);
    setActiveFilePath(generatedProject?.files?.[0]?.path || '');
    setActiveTab('preview');
  };

  const handleLaunchSavedOrHistory = (item) => {
    setGeneratorConfig({
      projectName: item.projectName || item.name || 'custom-app',
      language: item.language,
      framework: item.framework,
      database: item.database,
      components: item.components || [],
      requirements: item.summary || item.description || ''
    });
    setActiveTab('generator');
  };

  return (
    <ErrorBoundary>
      {/* Cinematic splash intro — plays once per session */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans relative overflow-x-hidden">
        {/* Cosmic Background: White canvas with black holes, stars & laptop learner */}
        <CosmicKnowledgeBackground />
        <FloatingCodeBlocks />
        <BracketDecorators />

        {/* Top Fixed Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenRoadmap={() => setIsRoadmapOpen(true)}
          onSearchFocus={() => setActiveTab('dashboard')}
        />

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
          {activeTab === 'dashboard' && (
            <DashboardPage
              catalog={catalog}
              onSelectPreset={handleSelectPreset}
              onStartGenerator={handleStartGenerator}
              onPreviewProject={(proj) => {
                setCurrentProject(proj);
                setActiveTab('preview');
              }}
              onOpenRoadmap={() => setIsRoadmapOpen(true)}
            />
          )}

          {activeTab === 'generator' && (
            <GeneratorPage
              catalog={catalog}
              initialConfig={generatorConfig}
              onGenerationComplete={handleGenerationComplete}
            />
          )}

          {activeTab === 'preview' && (
            <PreviewPage
              project={currentProject}
              onUpdateProject={setCurrentProject}
              activeFilePath={activeFilePath}
              onSelectFile={setActiveFilePath}
              onOpenChatbot={() => setIsChatbotOpen(true)}
              onBackToGenerator={() => setActiveTab('generator')}
            />
          )}

          {activeTab === 'compiler' && (
            <CompilerPage
              activeProject={currentProject}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'saved' && (
            <SavedTemplatesPage
              onLaunchTemplate={handleLaunchSavedOrHistory}
            />
          )}

          {activeTab === 'history' && (
            <HistoryPage
              onReGenerate={handleLaunchSavedOrHistory}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-zinc-800/80 bg-black/90 backdrop-blur-md py-6 text-xs text-zinc-500 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-indigo-400">
                templAte
              </span>
              <span>•</span>
              <span className="text-slate-400">Your Code. Your Structure. Your Foundation.</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsRoadmapOpen(true)}
                className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
              >
                Phase 2 AI Architecture
              </button>
              <span>•</span>
              <span className="text-emerald-400 font-mono">3D Animated Engine</span>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <ProfileModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />

        <AIRoadmapModal
          isOpen={isRoadmapOpen}
          onClose={() => setIsRoadmapOpen(false)}
        />

        {/* Rule-Based Customizer Chatbot */}
        <CustomizerChatbot
          project={currentProject}
          activeFilePath={activeFilePath}
          onUpdateProject={setCurrentProject}
          onSelectFile={(path) => {
            setActiveFilePath(path);
            setActiveTab('preview');
          }}
          onProjectGenerated={(proj) => {
            setCurrentProject(proj);
            setActiveFilePath(proj?.files?.[0]?.path || '');
            setActiveTab('preview');
          }}
          isOpen={isChatbotOpen}
          setIsOpen={setIsChatbotOpen}
        />
      </div>
    </ErrorBoundary>
  );
}
