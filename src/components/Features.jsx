import React from 'react';
import { motion } from 'framer-motion';
import { Network, ShieldAlert, FileCode, BellRing, Lock, Cpu, Sparkles } from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Network,
    title: 'W3C Distributed Tracing',
    description: 'Propagates trace context across HTTP, gRPC, and Kafka messages automatically without injecting headers in application code.',
    tag: 'Trace Context'
  },
  {
    icon: ShieldAlert,
    title: 'Automated PII Redaction',
    description: 'In-line WASM engine sanitizes social security numbers, API keys, and authorization headers before byte streaming.',
    tag: 'Zero PII Leak'
  },
  {
    icon: FileCode,
    title: 'GraphQL & gRPC AST Inspection',
    description: 'Decodes binary Protobuf frames and deeply parses GraphQL query syntax trees directly inside kernel space.',
    tag: 'Protocol Aware'
  },
  {
    icon: BellRing,
    title: 'Sub-Second Anomaly Webhooks',
    description: 'Detects sudden latency spikes or HTTP 5xx clusters and triggers instant alerts to PagerDuty, Slack, or Webhooks.',
    tag: 'Instant Alerting'
  },
  {
    icon: Lock,
    title: 'Cryptographic Audit Trail',
    description: 'Every captured span is signed with an immutable SHA-256 hash for strict compliance and security audit logs.',
    tag: 'Tamper Proof'
  },
  {
    icon: Cpu,
    title: 'Edge WASM Filter Extensions',
    description: 'Write custom Rust or AssemblyScript filter plugins to filter or modify telemetry streams at the host edge.',
    tag: 'Custom Logic'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 relative bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Developer Observability Stack
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for Modern API Infrastructures
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Everything backend engineers and SREs need for deep visibility into microservices and AI pipelines.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card glass-card-hover p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-cyan-600">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 font-mono tracking-tight mb-2">
                    {cap.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] font-mono text-cyan-700 font-semibold flex items-center gap-1">
                  <span>Explore Spec</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
