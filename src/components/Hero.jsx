import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Copy, Check, Terminal, Zap, Code2, Play } from 'lucide-react';

export default function Hero({ onOpenSandbox, themeAccent }) {
  const [copied, setCopied] = useState(false);
  const installCmd = "curl -fsSL https://pulsetrace.dev/install.sh | sh";

  const copyInstallCmd = () => {
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAccentGradient = () => {
    if (themeAccent === 'purple') return 'from-purple-600 via-violet-600 to-indigo-600';
    if (themeAccent === 'emerald') return 'from-emerald-600 via-teal-600 to-cyan-600';
    if (themeAccent === 'amber') return 'from-amber-600 via-orange-600 to-red-600';
    return 'from-cyan-600 via-blue-600 to-indigo-600';
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FAFAFC] via-white to-slate-50">
      {/* Grid Pattern & Glow */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-400/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Feature Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono text-slate-700 shadow-sm backdrop-blur-md">
            <span className="flex items-center gap-1.5 text-cyan-600 font-semibold">
              <Zap className="w-3.5 h-3.5 text-cyan-600" />
              OpenTelemetry Native
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">Zero Application Code Edits</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-center max-w-4xl mx-auto"
        >
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Zero-Overhead API Telemetry &{' '}
            <span className={`bg-gradient-to-r ${getAccentGradient()} bg-clip-text text-transparent`}>
              Linux eBPF Trace Engine.
            </span>
          </h1>

          {/* Honest Value Prop Subtitle */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Inspect every microservice HTTP payload, SQL bottleneck, and distributed span in real-time. Native kernel-level instrumentation with under <strong className="text-slate-900 font-semibold font-mono">0.15ms execution latency</strong>.
          </p>
        </motion.div>

        {/* CTAs & Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          {/* Primary CTA */}
          <a
            href="#sandbox"
            onClick={onOpenSandbox}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-900 text-white font-bold text-sm tracking-wide shadow-lg shadow-slate-900/10 hover:bg-slate-800 active:scale-[0.98] transition-all font-mono group"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Launch Interactive Sandbox</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Secondary Action */}
          <a
            href="#architecture"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-50 text-sm font-semibold shadow-sm transition-all font-mono"
          >
            <Code2 className="w-4 h-4 text-slate-500" />
            <span>Kernel Specs</span>
          </a>
        </motion.div>

        {/* One-Line CLI Install Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-xl mx-auto"
        >
          <div className="p-3 sm:p-4 rounded-xl bg-slate-900 text-slate-100 shadow-xl border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0 font-mono text-xs sm:text-sm text-slate-300 overflow-x-auto py-1">
              <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="text-slate-500 select-none">$</span>
              <span className="text-slate-100 select-all font-mono truncate">{installCmd}</span>
            </div>
            
            <button
              onClick={copyInstallCmd}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-cyan-400 transition-colors shrink-0 flex items-center gap-1.5 text-xs font-mono"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 hidden sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Real Engineering Metrics Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-600">&lt; 0.15ms</div>
            <div className="text-xs text-slate-500 mt-1">p99 Probe Latency</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-600">4 MB</div>
            <div className="text-xs text-slate-500 mt-1">Daemonset RAM Limit</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="text-xl sm:text-2xl font-bold font-mono text-indigo-600">100%</div>
            <div className="text-xs text-slate-500 mt-1">OpenTelemetry OTLP</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm text-center">
            <div className="text-xl sm:text-2xl font-bold font-mono text-amber-600">0 Lines</div>
            <div className="text-xs text-slate-500 mt-1">SDK Code Modification</div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
