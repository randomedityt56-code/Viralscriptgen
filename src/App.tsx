import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Flame, Share2, Copy, CheckCircle2, RotateCcw, Layout, BarChart, Library, Settings, Search, Rocket } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateViralContent } from './services/gemini';
import { cn } from './lib/utils';

export default function App() {
  const [niche, setNiche] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!niche.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await generateViralContent(niche);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-mesh text-white font-sans selection:bg-accent-red selection:text-white">
      <div className="flex h-screen p-6 gap-6 box-border">
        {/* Sidebar */}
        <aside className="glass w-64 p-5 flex flex-col gap-8 shrink-0 hidden md:flex">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center font-bold text-lg">
              VS
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight leading-none">ViralScript</h2>
              <span className="text-[10px] opacity-60 uppercase tracking-widest">AI Engine v4.0</span>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { icon: Zap, label: 'Generator', active: true },
              { icon: BarChart, label: 'Analytics' },
              { icon: Library, label: 'Library' },
              { icon: Settings, label: 'Settings' },
            ].map((item) => (
              <div 
                key={item.label}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors font-medium text-sm",
                  item.active ? "bg-white/10 border border-white/10" : "hover:bg-white/5 opacity-60 hover:opacity-100"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="glass-dark p-4 text-xs">
              <p className="opacity-60 mb-2 font-medium">Credits remaining</p>
              <div className="h-1 bg-white/10 rounded-full mb-3 overflow-hidden">
                <div className="h-full bg-accent-red w-3/4 rounded-full" />
              </div>
              <p className="font-bold">75 / 100 Generations</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col gap-6 overflow-hidden">
          {/* Header & Input */}
          <header className="glass p-5 md:p-6 flex flex-col md:flex-row gap-4 items-center shrink-0">
            <div className="flex-1 relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
              <input 
                type="text" 
                placeholder="Enter your niche (e.g., Tech, Gaming, Wellness)" 
                className="w-full bg-white/5 border border-white/10 p-3.5 pl-12 rounded-xl text-white outline-none focus:border-white/20 transition-all font-medium"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>
            <button 
              id="generate-btn"
              onClick={handleGenerate}
              disabled={isGenerating || !niche.trim()}
              className="btn-accent px-8 py-3.5 h-[52px] w-full md:w-auto shrink-0 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <RotateCcw className="w-5 h-5 animate-spin" />
              ) : (
                <Rocket className="w-5 h-5 fill-current" />
              )}
              {isGenerating ? 'Generating...' : 'Generate Viral Idea'}
            </button>
          </header>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {!result ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 glass flex items-center justify-center mb-6">
                  <Layout className="w-10 h-10 text-white/20" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Ready to go viral?</h3>
                <p className="text-white/40 max-w-sm">Enter your niche above and let our AI engineer the perfect hook and script for your next video.</p>
                {error && (
                  <p className="mt-6 p-4 bg-accent-red/10 border border-accent-red/20 text-accent-red rounded-xl text-sm font-bold">{error}</p>
                )}
              </div>
            ) : (
              <motion.section 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 flex flex-col gap-6">
                  {/* Script Composition */}
                  <div className="glass p-6 md:p-8 flex-1">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-[11px] font-bold uppercase tracking-widest text-white/40">Script Composition</h3>
                      <div className="tag-label">AI Generated</div>
                    </div>
                    {/* React Markdown display matching the theme's aesthetic */}
                    <div className="prose prose-invert max-w-none prose-p:text-white/80 prose-li:text-white/80 prose-h1:text-viral-gold prose-h1:text-2xl prose-h1:mb-4 bg-black/30 p-6 md:p-8 rounded-xl border border-white/5">
                      <ReactMarkdown>{result}</ReactMarkdown>
                    </div>
                    <div className="mt-4 flex justify-end">
                      <button 
                        onClick={copyToClipboard}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-xs font-bold transition-all"
                      >
                        {copied ? <CheckCircle2 className="w-4 h-4 text-success-green" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'COPIED' : 'COPY CONTENT'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Metrics / Mini Widgets */}
                  <div className="glass p-6 flex flex-col justify-center items-center text-center gap-2">
                    <div className="text-3xl mb-1 flex items-center justify-center bg-success-green/10 w-12 h-12 rounded-full mx-auto">🚀</div>
                    <h4 className="text-sm font-bold opacity-60">Predicted Impact</h4>
                    <div className="text-4xl font-black text-success-green leading-none">85%</div>
                    <p className="text-[10px] opacity-40 uppercase tracking-widest">High Viral Probability</p>
                  </div>

                  <div className="glass p-6 flex-1 min-h-[300px]">
                    <div className="flex items-center gap-2 mb-4">
                      <Flame className="w-4 h-4 text-accent-red" />
                      <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Performance Score</h3>
                    </div>
                    <div className="space-y-6 mt-8">
                      {[
                        { label: 'Retention Hook', score: 92 },
                        { label: 'Energy Level', score: 88 },
                        { label: 'Platform Fit', score: 95 },
                      ].map((bar) => (
                        <div key={bar.label}>
                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2 text-white/60">
                            <span>{bar.label}</span>
                            <span>{bar.score}%</span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${bar.score}%` }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className="h-full accent-gradient rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto pt-8">
                       <button 
                        onClick={() => setResult(null)}
                        className="w-full flex items-center justify-center gap-2 text-white/40 hover:text-white transition-colors font-bold uppercase tracking-widest text-[10px]"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Regenerate Idea
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

