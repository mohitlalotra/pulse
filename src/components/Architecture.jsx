import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Zap, Network, CheckCircle2, Layers } from 'lucide-react';

const PIPELINE_NODES = [
  {
    id: 'ebpf-hook',
    title: '1. Linux eBPF Kernel Hooks',
    subtitle: 'Socket & Kprobe Tracing',
    icon: Cpu,
    color: 'border-cyan-300 bg-cyan-50 text-cyan-700',
    description: 'Hooks directly into kernel TCP socket syscalls (`tcp_v4_connect`, `sys_enter_write`). Captures raw HTTP headers, payload bytes, and SQL queries with < 0.12ms execution delay without modifying application code.',
    specs: ['Zero SDK overhead', 'Kernel v5.4+ support', 'Zero-copy socket read']
  },
  {
    id: 'ring-buffer',
    title: '2. Lock-Free Ring Buffer',
    subtitle: 'High-Throughput IPC',
    icon: Network,
    color: 'border-teal-300 bg-teal-50 text-teal-700',
    description: 'Shared memory ring buffer transfers binary trace payloads from Linux kernel space to user space without context switches or memory allocations.',
    specs: ['512MB RAM cap', '50,000+ events/sec', 'Zero lock contention']
  },
  {
    id: 'wasm-engine',
    title: '3. WASM Edge Filter Engine',
    subtitle: 'JIT PII Redaction',
    icon: ShieldCheck,
    color: 'border-indigo-300 bg-indigo-50 text-indigo-700',
    description: 'Runs lightweight WebAssembly security policies in-line. Automatically redacts PII (SSNs, credit cards, auth tokens) before telemetry leaves host memory.',
    specs: ['Automated PII masking', 'Custom RegEx policies', 'Sub-millisecond JIT']
  },
  {
    id: 'otlp-sink',
    title: '4. OTLP Standard Exporter',
    subtitle: 'OpenTelemetry Compatibility',
    icon: Zap,
    color: 'border-emerald-300 bg-emerald-50 text-emerald-700',
    description: 'Pushes standard OTLP gRPC/HTTP spans directly to Prometheus, Grafana, Jaeger, or Datadog without vendor lock-in.',
    specs: ['100% OTLP Compliant', 'gRPC Stream Batching', 'Zero Vendor Lock-in']
  }
];

export default function Architecture() {
  const [selectedNode, setSelectedNode] = useState(PIPELINE_NODES[0]);

  return (
    <section id="architecture" className="py-16 md:py-24 relative bg-slate-100/70 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 border border-violet-200 text-violet-800 text-xs font-mono mb-3">
            <Layers className="w-3.5 h-3.5" />
            Kernel-Level Telemetry Architecture
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How PulseTrace Captures Traces at Kernel Speed
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            No application code changes required. Built on Linux eBPF kernel probes, lock-free ring buffers, and native OpenTelemetry standards.
          </p>
        </div>

        {/* Interactive Pipeline Nodes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          {PIPELINE_NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = selectedNode.id === node.id;
            return (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer relative ${
                  isSelected 
                    ? `bg-white border-cyan-500 shadow-xl shadow-cyan-500/10 scale-[1.02]` 
                    : 'bg-white/70 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                {/* Step Icon */}
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${node.color}`}>
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-bold text-slate-900 text-base font-mono">{node.title}</h3>
                <p className="text-xs text-slate-500 font-mono mt-1">{node.subtitle}</p>

                {/* Active Indicator Pulse */}
                {isSelected && (
                  <span className="absolute top-4 right-4 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Node Technical Specs Box */}
        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl backdrop-blur-xl bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Description */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-mono font-bold">
                  {selectedNode.title}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {selectedNode.subtitle} Technical Implementation
              </h3>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {selectedNode.description}
              </p>

              <div className="pt-2 flex flex-wrap gap-2">
                {selectedNode.specs.map((spec, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-mono text-cyan-800">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Architecture Code Diagram Preview */}
            <div className="lg:col-span-5 bg-slate-900 p-5 rounded-xl border border-slate-800 font-mono text-xs text-slate-200">
              <div className="text-slate-400 pb-2 border-b border-slate-800 flex items-center justify-between">
                <span>kernel_probe.c</span>
                <span className="text-emerald-400">BPF_PROG_TYPE_KPROBE</span>
              </div>
              <pre className="mt-3 text-cyan-300 overflow-x-auto leading-relaxed">
{`SEC("kprobe/sys_enter_write")
int bpf_trace_http_write(struct pt_regs *ctx) {
    u64 pid_tgid = bpf_get_current_pid_tgid();
    struct trace_event_t event = {};
    
    // Zero-copy read socket buffer
    bpf_probe_read_user(&event.payload, 
                        sizeof(event.payload), 
                        ctx->di);
    
    bpf_ringbuf_submit(&event, 0);
    return 0;
}`}
              </pre>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
