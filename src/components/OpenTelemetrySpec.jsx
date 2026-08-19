import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Check, Copy, FileJson, Server, Network, ArrowRight, Share2, Layers } from 'lucide-react';

const OTLP_PROVIDERS = [
  { name: 'Grafana Tempo / Loki', status: 'Native OTLP/gRPC', latency: '0.08ms' },
  { name: 'Jaeger Tracing', status: 'OTLP Exporter Ready', latency: '0.10ms' },
  { name: 'Prometheus Remote Write', status: 'Metrics Exporter', latency: '0.12ms' },
  { name: 'Datadog Agent', status: 'OTLP Collector Dual Ingest', latency: '0.14ms' },
  { name: 'AWS X-Ray', status: 'SigV4 OTLP Ingestion', latency: '0.15ms' }
];

export default function OpenTelemetrySpec() {
  const [selectedFormat, setSelectedFormat] = useState('otlp-grpc'); // 'otlp-grpc' | 'w3c-header' | 'protobuf-json'
  const [copied, setCopied] = useState(false);

  const getSpecCode = () => {
    if (selectedFormat === 'w3c-header') {
      return `// W3C Trace Context (traceparent)
// Format: {version}-{trace_id}-{parent_id}-{trace_flags}
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
tracestate: pulsetrace=p99_0.12ms;sampling=1.0`;
    }
    if (selectedFormat === 'protobuf-json') {
      return `{
  "resourceSpans": [
    {
      "resource": {
        "attributes": [
          { "key": "service.name", "value": { "stringValue": "checkout-service" } },
          { "key": "ebpf.probe.version", "value": { "stringValue": "v2.4.0" } }
        ]
      },
      "scopeSpans": [
        {
          "scope": { "name": "io.pulsetrace.kernel" },
          "spans": [
            {
              "traceId": "4bf92f3577b34da6a3ce929d0e0e4736",
              "spanId": "00f067aa0ba902b7",
              "name": "HTTP POST /v1/payments/charge",
              "kind": "SPAN_KIND_SERVER",
              "startTimeUnixNano": "1771384800000000000",
              "endTimeUnixNano": "1771384800018400000",
              "attributes": [
                { "key": "http.status_code", "value": { "intValue": 200 } },
                { "key": "ebpf.latency_overhead_ms", "value": { "doubleValue": 0.12 } }
              ]
            }
          ]
        }
      ]
    }
  ]
}`;
    }
    return `// OpenTelemetry Collector Protocol Configuration (otlp_config.yaml)
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

exporters:
  otlp/pulsetrace:
    endpoint: "ingest.pulsetrace.dev:4317"
    tls:
      insecure: false

service:
  pipelines:
    traces:
      receivers: [otlp]
      exporters: [otlp/pulsetrace]`;
  };

  const copySpec = () => {
    navigator.clipboard.writeText(getSpecCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="open-telemetry" className="py-16 md:py-24 relative bg-white border-t border-slate-200">
      {/* Anchor duplicate id for navigation smooth scroll matching #open-source */}
      <div id="open-source" className="scroll-mt-24" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5" />
            100% Native OpenTelemetry Standard
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            OpenTelemetry (OTLP) Protocol & Export Specs
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Zero vendor lock-in. PulseTrace exports standard W3C Trace Context and OTLP Protobuf payloads directly to your existing APM collectors over gRPC or HTTP.
          </p>
        </div>

        {/* Spec Inspector Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Code Selector & Interactive Viewer */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Format Tab Selectors */}
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200 overflow-x-auto">
              <button
                onClick={() => setSelectedFormat('otlp-grpc')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selectedFormat === 'otlp-grpc' ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Server className="w-3.5 h-3.5 text-cyan-600" />
                OTLP Collector Config
              </button>

              <button
                onClick={() => setSelectedFormat('w3c-header')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selectedFormat === 'w3c-header' ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Share2 className="w-3.5 h-3.5 text-indigo-600" />
                W3C Traceparent Header
              </button>

              <button
                onClick={() => setSelectedFormat('protobuf-json')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  selectedFormat === 'protobuf-json' ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileJson className="w-3.5 h-3.5 text-emerald-600" />
                Protobuf JSON Payload
              </button>
            </div>

            {/* Code Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 text-slate-100 border border-slate-800 shadow-xl font-mono text-xs relative group">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400 text-[11px]">
                <span>SPECIFICATION OUTPUT ({selectedFormat.toUpperCase()})</span>
                <button
                  onClick={copySpec}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-700 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <pre className="text-cyan-300 overflow-x-auto max-h-[340px] leading-relaxed">
                {getSpecCode()}
              </pre>
            </div>

          </div>

          {/* Right Column: Compatibility Grid */}
          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <span className="font-bold text-slate-900 text-sm font-mono flex items-center gap-2">
                <Network className="w-4 h-4 text-cyan-600" />
                Verified OTLP Backend Compatibility
              </span>
            </div>

            <div className="space-y-3">
              {OTLP_PROVIDERS.map((provider, i) => (
                <div key={i} className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-sm">
                  <div>
                    <div className="font-bold text-slate-900 text-xs font-mono">{provider.name}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">{provider.status}</div>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 font-mono text-[11px] font-bold">
                    {provider.latency}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs font-mono text-slate-500 leading-relaxed">
              * PulseTrace attaches eBPF telemetry directly to the Linux socket layer, encoding spans into standard OTLP v1.0 Protobuf structures in kernel space.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
