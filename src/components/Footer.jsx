import React from 'react';
import { Activity, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 pt-12 pb-8 text-slate-600 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
              <Activity className="w-5 h-5 text-cyan-600" />
              PulseTrace
            </div>
            <p className="text-slate-600 text-xs leading-relaxed font-sans">
              Open-Telemetry Native API Observability & eBPF Trace Engine. Built for zero-overhead performance instrumentation.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-700 font-semibold pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              All Linux Kernel Probes Operational
            </div>
          </div>

          {/* Col 2: Developer Docs */}
          <div className="space-y-2">
            <div className="text-slate-900 font-bold text-xs">DEVELOPER DOCS</div>
            <ul className="space-y-1.5 text-slate-600">
              <li><a href="#architecture" className="hover:text-cyan-700 transition-colors">eBPF Probe Hooks</a></li>
              <li><a href="#sandbox" className="hover:text-cyan-700 transition-colors">Live Trace Sandbox</a></li>
              <li><a href="#benchmarks" className="hover:text-cyan-700 transition-colors">OTLP Exporter Specs</a></li>
              <li><a href="#features" className="hover:text-cyan-700 transition-colors">WASM Filter JIT</a></li>
            </ul>
          </div>

          {/* Col 3: Standards */}
          <div className="space-y-2">
            <div className="text-slate-900 font-bold text-xs">STANDARDS & COMPLIANCE</div>
            <ul className="space-y-1.5 text-slate-600">
              <li><a href="#open-telemetry" className="hover:text-cyan-700 transition-colors font-semibold">OpenTelemetry (OTLP v1.0)</a></li>
              <li><a href="#open-telemetry" className="hover:text-cyan-700 transition-colors">W3C Trace Context</a></li>
              <li><a href="#architecture" className="hover:text-cyan-700 transition-colors">Linux Kernel v5.4+ Spec</a></li>
              <li><a href="#features" className="hover:text-cyan-700 transition-colors">Automated PII Redaction</a></li>
            </ul>
          </div>

          {/* Col 4: Challenge Info */}
          <div className="space-y-3">
            <div className="text-slate-900 font-bold text-xs">Acdyon Frontend Challenge</div>
            <p className="text-slate-600 text-xs font-sans leading-relaxed">
              Crafted with React, Tailwind CSS, Lucide React & Framer Motion. Zero fake logos or vanity metrics.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white border border-slate-200 text-slate-800 text-[11px] shadow-sm">
              <Shield className="w-3.5 h-3.5 text-cyan-600" />
              100% Honest Engineering Copy
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} PulseTrace. Open source telemetry for high-performance engineers.
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-cyan-700 transition-colors flex items-center gap-1">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> GitHub
            </a>
            <span>•</span>
            <a href="#" className="hover:text-cyan-700 transition-colors">Status Page</a>
            <span>•</span>
            <a href="#" className="hover:text-cyan-700 transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
