import React, { useState } from 'react';
import { Activity, Command, Menu, X, Cpu } from 'lucide-react';

export default function Navbar({ onOpenCommandPalette, themeAccent }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getAccentGlow = () => {
    if (themeAccent === 'purple') return 'from-violet-600 to-purple-600';
    if (themeAccent === 'emerald') return 'from-emerald-500 to-teal-600';
    if (themeAccent === 'amber') return 'from-amber-500 to-orange-600';
    return 'from-cyan-500 to-blue-600';
  };

  const getAccentBadge = () => {
    if (themeAccent === 'purple') return 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100';
    if (themeAccent === 'emerald') return 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100';
    if (themeAccent === 'amber') return 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100';
    return 'bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-100';
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/85 border-b border-slate-200/90 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${getAccentGlow()} p-[1px] shadow-md transition-transform group-hover:scale-105`}>
              <div className="w-full h-full bg-white rounded-[11px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-cyan-600 group-hover:text-cyan-700 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-slate-900 flex items-center gap-1.5">
                PulseTrace
                <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 text-cyan-700 border border-cyan-200">
                  v2.4
                </span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono hidden sm:inline-block">eBPF Telemetry Engine</span>
            </div>
          </a>

          {/* System Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/90 border border-slate-200 text-xs text-slate-700 shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[11px] text-slate-700 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-600" />
              eBPF Hook Active <span className="text-slate-300">|</span> <span className="text-emerald-700 font-semibold">0.12ms latency overhead</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#sandbox" className="hover:text-cyan-600 transition-colors py-1">Sandbox</a>
            <a href="#architecture" className="hover:text-cyan-600 transition-colors py-1">Architecture</a>
            <a href="#benchmarks" className="hover:text-cyan-600 transition-colors py-1">Benchmarks</a>
            <a href="#features" className="hover:text-cyan-600 transition-colors py-1">Capabilities</a>
            <a href="#open-source" className="hover:text-cyan-600 transition-colors py-1">Open Telemetry</a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Command Palette Trigger */}
            <button
              onClick={onOpenCommandPalette}
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${getAccentBadge()}`}
              title="Open Command Palette (Ctrl + K)"
            >
              <Command className="w-3.5 h-3.5" />
              <span>Cmd+K</span>
            </button>

            {/* CTA button */}
            <a
              href="#sandbox"
              className={`px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 shadow-md transition-all font-mono active:scale-95`}
            >
              Live Demo
            </a>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[11px] text-emerald-700 font-semibold">eBPF Active (0.12ms overhead)</span>
          </div>

          <div className="flex flex-col gap-2 font-medium text-sm text-slate-700">
            <a 
              href="#sandbox" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-cyan-700 transition-colors"
            >
              Interactive Sandbox
            </a>
            <a 
              href="#architecture" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-cyan-700 transition-colors"
            >
              Kernel Architecture
            </a>
            <a 
              href="#benchmarks" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-cyan-700 transition-colors"
            >
              Honest Benchmarks
            </a>
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-cyan-700 transition-colors"
            >
              Capabilities
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="w-full text-left px-3 py-2 rounded-lg bg-cyan-50 text-cyan-700 border border-cyan-200 font-mono text-xs flex items-center justify-between"
            >
              <span>Command Palette</span>
              <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">Ctrl + K</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
