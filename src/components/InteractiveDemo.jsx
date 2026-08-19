import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, Terminal, Code2, Sliders, Play, Pause, RefreshCw, 
  CheckCircle2, AlertTriangle, Search, Copy, Check, 
  ChevronRight, ShieldAlert, Sparkles, Bot, Loader2
} from 'lucide-react';
import { analyzeTraceWithGemini } from '../utils/geminiAi';

const INITIAL_TRACES = [
  {
    id: 'tr-9081',
    timestamp: '14:20:08.120',
    method: 'POST',
    path: '/v1/ai/completions',
    status: 200,
    duration: '18.4ms',
    size: '1.4 KB',
    service: 'llm-gateway',
    spans: [
      { name: 'eBPF kprobe/tcp_connect', duration: '0.12ms', color: 'bg-cyan-500' },
      { name: 'TLS Decrypt (Kernel Ring)', duration: '0.42ms', color: 'bg-teal-500' },
      { name: 'WASM PII Redaction Filter', duration: '0.80ms', color: 'bg-indigo-500' },
      { name: 'LLM Upstream API Dispatch', duration: '14.20ms', color: 'bg-violet-500' },
      { name: 'OTLP Exporter Queue', duration: '2.86ms', color: 'bg-emerald-500' }
    ],
    requestPayload: {
      model: 'pulse-llm-v1',
      prompt: 'Summarize distributed trace spans',
      temperature: 0.2,
      max_tokens: 256
    },
    responsePayload: {
      id: 'cmpl-8902',
      status: 'completed',
      tokens_used: 142,
      latency_p99_ms: 18.4
    }
  },
  {
    id: 'tr-9082',
    timestamp: '14:20:09.045',
    method: 'GET',
    path: '/v2/vector/search',
    status: 200,
    duration: '4.2ms',
    size: '8.1 KB',
    service: 'vector-index',
    spans: [
      { name: 'eBPF kprobe/socket', duration: '0.08ms', color: 'bg-cyan-500' },
      { name: 'Milvus HNSW Index Probe', duration: '3.10ms', color: 'bg-violet-500' },
      { name: 'OTLP Exporter Queue', duration: '1.02ms', color: 'bg-emerald-500' }
    ],
    requestPayload: {
      vector_dim: 1536,
      top_k: 10,
      namespace: 'production-telemetry'
    },
    responsePayload: {
      matches_found: 10,
      query_time_ms: 3.1
    }
  },
  {
    id: 'tr-9083',
    timestamp: '14:20:09.890',
    method: 'POST',
    path: '/v1/payments/charge',
    status: 422,
    duration: '12.8ms',
    size: '0.4 KB',
    service: 'billing-svc',
    spans: [
      { name: 'eBPF kprobe/tcp_connect', duration: '0.11ms', color: 'bg-cyan-500' },
      { name: 'Stripe Signature Verify', duration: '2.40ms', color: 'bg-yellow-500' },
      { name: 'Postgres DB Tx Isolation', duration: '9.80ms', color: 'bg-rose-500' },
      { name: 'WASM Schema Validation Error', duration: '0.49ms', color: 'bg-rose-600' }
    ],
    requestPayload: {
      amount: -4500,
      currency: 'USD',
      customer_id: 'cus_991823'
    },
    responsePayload: {
      error: 'Unprocessable Entity',
      message: 'amount must be a positive integer',
      code: 'INVALID_AMOUNT'
    }
  },
  {
    id: 'tr-9084',
    timestamp: '14:20:10.412',
    method: 'DELETE',
    path: '/v1/auth/sessions/active',
    status: 200,
    duration: '2.1ms',
    size: '0.2 KB',
    service: 'auth-svc',
    spans: [
      { name: 'eBPF kprobe/socket', duration: '0.09ms', color: 'bg-cyan-500' },
      { name: 'Redis Cache Flush', duration: '1.40ms', color: 'bg-emerald-500' },
      { name: 'OTLP Exporter Queue', duration: '0.61ms', color: 'bg-teal-500' }
    ],
    requestPayload: {
      session_token: 'sess_live_9921ab***'
    },
    responsePayload: {
      revoked: true,
      sessions_cleared: 1
    }
  }
];

const INITIAL_LOGS = [
  { id: 1, time: '14:20:05.102', level: 'INFO', msg: 'Kernel probe eBPF v2.4 attached to eth0 interface', source: 'ebpf-agent' },
  { id: 2, time: '14:20:06.330', level: 'DEBUG', msg: 'WASM JIT compiled schema filter in 0.42ms', source: 'wasm-engine' },
  { id: 3, time: '14:20:07.891', level: 'INFO', msg: 'OTLP GRPC exporter connected to collector endpoint', source: 'otlp-sink' },
  { id: 4, time: '14:20:09.891', level: 'WARN', msg: 'HTTP 422 detected on /v1/payments/charge - payload mismatch', source: 'telemetry-alert' },
  { id: 5, time: '14:20:10.012', level: 'DEBUG', msg: 'PII Scrubbing regex matched email string, masked to [REDACTED_EMAIL]', source: 'pii-filter' },
  { id: 6, time: '14:20:11.450', level: 'INFO', msg: 'Ring buffer utilization at 3.2% (14.2 MB / 512 MB reserved)', source: 'kernel-mem' },
];

export default function InteractiveDemo({ simulatedOutage, themeAccent }) {
  const [activeTab, setActiveTab] = useState('traces');
  const [traces, setTraces] = useState(INITIAL_TRACES);
  const [selectedTrace, setSelectedTrace] = useState(INITIAL_TRACES[0]);
  const [isSimulatingRequest, setIsSimulatingRequest] = useState(false);
  const [copiedTrace, setCopiedTrace] = useState(false);

  // Gemini AI Analysis state
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState(false);

  const [payloadText, setPayloadText] = useState(JSON.stringify(INITIAL_TRACES[0].requestPayload, null, 2));
  const [payloadStatus, setPayloadStatus] = useState(null);

  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [logFilter, setLogFilter] = useState('ALL');
  const [logSearch, setLogSearch] = useState('');
  const [isStreamingLogs, setIsStreamingLogs] = useState(true);

  const [targetRPS, setTargetRPS] = useState(12500);

  // Reset AI analysis when selected trace changes
  useEffect(() => {
    setAiAnalysis(null);
  }, [selectedTrace]);

  useEffect(() => {
    if (!isStreamingLogs) return;
    const interval = setInterval(() => {
      const logLevels = ['INFO', 'DEBUG', 'INFO', 'WARN', 'INFO'];
      const sources = ['ebpf-agent', 'otlp-sink', 'pii-filter', 'kernel-mem'];
      const messages = [
        'Captured ring-buffer event socket syscall',
        `OTLP batch exported (${Math.floor(Math.random() * 40 + 10)} spans)`,
        `eBPF probe latency benchmark: 0.12ms`,
        `Ring buffer memory sweep complete: 0 drops`
      ];
      const randomLevel = logLevels[Math.floor(Math.random() * logLevels.length)];
      const randomSource = sources[Math.floor(Math.random() * sources.length)];
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const timeStr = new Date().toISOString().split('T')[1].slice(0, 12);

      setLogs(prev => [
        { id: Date.now(), time: timeStr, level: randomLevel, msg: randomMsg, source: randomSource },
        ...prev.slice(0, 19)
      ]);
    }, 2800);
    return () => clearInterval(interval);
  }, [isStreamingLogs]);

  const triggerMockRequest = () => {
    setIsSimulatingRequest(true);
    setTimeout(() => {
      const paths = ['/v1/graphql/query', '/v2/search/items', '/v1/users/me', '/v1/ai/embeddings'];
      const methods = ['POST', 'GET', 'POST', 'GET'];
      const randIdx = Math.floor(Math.random() * paths.length);
      const newDuration = (Math.random() * 12 + 2).toFixed(1);
      const timeStr = new Date().toISOString().split('T')[1].slice(0, 12);

      const newTrace = {
        id: `tr-${Math.floor(Math.random() * 9000 + 1000)}`,
        timestamp: timeStr,
        method: methods[randIdx],
        path: paths[randIdx],
        status: 200,
        duration: `${newDuration}ms`,
        size: `${(Math.random() * 3 + 0.5).toFixed(1)} KB`,
        service: 'api-gateway',
        spans: [
          { name: 'eBPF kprobe/socket', duration: '0.10ms', color: 'bg-cyan-500' },
          { name: 'WASM Filter Chain', duration: '0.50ms', color: 'bg-teal-500' },
          { name: 'App Handler Exec', duration: `${(newDuration - 1.2).toFixed(1)}ms`, color: 'bg-violet-500' },
          { name: 'OTLP Telemetry Push', duration: '0.60ms', color: 'bg-emerald-500' }
        ],
        requestPayload: {
          simulated_event: true,
          client: 'interactive_demo_sandbox',
          rand_seed: Math.floor(Math.random() * 99999)
        },
        responsePayload: {
          ok: true,
          execution_time_ms: parseFloat(newDuration)
        }
      };

      setTraces(prev => [newTrace, ...prev.slice(0, 4)]);
      setSelectedTrace(newTrace);
      setIsSimulatingRequest(false);
    }, 600);
  };

  const handleRunGeminiTraceAnalysis = async () => {
    setIsAnalyzingAi(true);
    const result = await analyzeTraceWithGemini(selectedTrace);
    setAiAnalysis(result);
    setIsAnalyzingAi(false);
  };

  const testPayloadValidation = async () => {
    try {
      const parsed = JSON.parse(payloadText);
      setIsAnalyzingAi(true);
      const aiResult = await analyzeTraceWithGemini({
        path: '/v1/payload/validate',
        status: 200,
        requestPayload: parsed
      });
      setIsAnalyzingAi(false);

      setPayloadStatus({
        type: 'success',
        msg: 'Schema Validation PASSED. Zero WASM filter violations detected.',
        latency: '0.14ms',
        parsed,
        aiInsight: aiResult
      });
    } catch (err) {
      setPayloadStatus({
        type: 'error',
        msg: `JSON Syntax Error: ${err.message}`,
        latency: '0.02ms'
      });
    }
  };

  const copyTracePayload = () => {
    navigator.clipboard.writeText(JSON.stringify(selectedTrace, null, 2));
    setCopiedTrace(true);
    setTimeout(() => setCopiedTrace(false), 2000);
  };

  const filteredLogs = logs.filter(l => {
    if (logFilter !== 'ALL' && l.level !== logFilter) return false;
    if (logSearch && !l.msg.toLowerCase().includes(logSearch.toLowerCase())) return false;
    return true;
  });

  return (
    <section id="sandbox" className="py-16 md:py-24 relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 border border-cyan-200 text-cyan-800 text-xs font-mono mb-3">
            <Activity className="w-3.5 h-3.5" />
            Interactive Product Demo
            <span className="ml-1 px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-bold border border-purple-200">
              ● Google AI Connected
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Real-Time Telemetry & eBPF Inspection Sandbox
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Explore live microservice distributed spans, validate raw payload schemas, stream kernel terminal logs, and get real-time Google Gemini AI diagnostics.
          </p>
        </div>

        {/* Outage Banner Alert */}
        {simulatedOutage && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center justify-between gap-4 animate-pulse">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />
              <div className="text-xs sm:text-sm font-mono">
                <strong>SIMULATED OUTAGE ACTIVE:</strong> Synthetic 500 error injection enabled on <code>/v1/payments</code>. eBPF probes auto-capturing stack traces.
              </div>
            </div>
            <span className="text-xs px-2 py-1 bg-rose-200 rounded font-mono text-rose-900 shrink-0">STRESS TEST MODE</span>
          </div>
        )}

        {/* Interactive Dashboard Container */}
        <div className="glass-card rounded-2xl border border-slate-200 shadow-2xl overflow-hidden backdrop-blur-2xl bg-white">
          
          {/* Top Bar / Tab Nav */}
          <div className="bg-slate-100/90 border-b border-slate-200 px-4 pt-3 flex flex-wrap items-center justify-between gap-4">
            
            {/* Window Controls Visual */}
            <div className="hidden sm:flex items-center gap-2 pr-4 border-r border-slate-300">
              <span className="w-3 h-3 rounded-full bg-rose-400 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span>
              <span className="text-xs font-mono text-slate-500 ml-2">pulsetrace-dashboard</span>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto py-1">
              <button
                onClick={() => setActiveTab('traces')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all font-mono whitespace-nowrap ${
                  activeTab === 'traces' 
                    ? 'bg-white text-cyan-800 border border-slate-200 shadow-sm font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Activity className="w-4 h-4 text-cyan-600" />
                Live Traces Stream
              </button>

              <button
                onClick={() => setActiveTab('payload')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all font-mono whitespace-nowrap ${
                  activeTab === 'payload' 
                    ? 'bg-white text-cyan-800 border border-slate-200 shadow-sm font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Code2 className="w-4 h-4 text-violet-600" />
                Payload Inspector
              </button>

              <button
                onClick={() => setActiveTab('terminal')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all font-mono whitespace-nowrap ${
                  activeTab === 'terminal' 
                    ? 'bg-white text-cyan-800 border border-slate-200 shadow-sm font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Terminal className="w-4 h-4 text-emerald-600" />
                eBPF Logs Console
              </button>

              <button
                onClick={() => setActiveTab('stress')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all font-mono whitespace-nowrap ${
                  activeTab === 'stress' 
                    ? 'bg-white text-cyan-800 border border-slate-200 shadow-sm font-bold' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Sliders className="w-4 h-4 text-amber-600" />
                Load & Latency Simulator
              </button>
            </div>

            {/* Quick Action Button */}
            <div className="ml-auto flex items-center gap-2 py-1">
              <button
                onClick={triggerMockRequest}
                disabled={isSimulatingRequest}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-mono transition-all active:scale-95 disabled:opacity-50 shadow-sm"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSimulatingRequest ? 'animate-spin' : ''}`} />
                <span>Simulate Request</span>
              </button>
            </div>

          </div>

          {/* TAB 1: LIVE TRACES STREAM */}
          {activeTab === 'traces' && (
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[480px] bg-white">
              
              {/* Left Column: Trace List */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 pb-2 border-b border-slate-200">
                  <span>ACTIVE SPANS ({traces.length})</span>
                  <span className="text-emerald-600 font-semibold">● Live Feed</span>
                </div>

                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                  {traces.map((tr) => {
                    const isSelected = selectedTrace.id === tr.id;
                    return (
                      <div
                        key={tr.id}
                        onClick={() => setSelectedTrace(tr)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-100 border-cyan-400 shadow-md'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                              tr.method === 'POST' ? 'bg-cyan-100 text-cyan-800' :
                              tr.method === 'GET' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {tr.method}
                            </span>
                            <span className="text-slate-900 font-semibold truncate max-w-[140px] sm:max-w-[180px]">{tr.path}</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            tr.status < 400 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'
                          }`}>
                            {tr.status}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-slate-500">
                          <span>{tr.service}</span>
                          <div className="flex items-center gap-3">
                            <span className="text-cyan-700 font-semibold">{tr.duration}</span>
                            <span className="text-slate-400">{tr.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Detailed Trace Breakdown & AI Assistant */}
              <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between">
                
                <div>
                  {/* Trace Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">Trace ID:</span>
                      <span className="text-cyan-700 font-bold">{selectedTrace.id}</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-slate-700">{selectedTrace.service}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRunGeminiTraceAnalysis}
                        disabled={isAnalyzingAi}
                        className="flex items-center gap-1.5 px-3 py-1 rounded bg-purple-600 hover:bg-purple-700 text-white font-semibold text-[11px] shadow-sm transition-all disabled:opacity-50 font-mono"
                      >
                        {isAnalyzingAi ? <Loader2 className="w-3 h-3 animate-spin" /> : <Bot className="w-3 h-3" />}
                        <span>{isAnalyzingAi ? 'Analyzing...' : 'Gemini AI Diagnostics'}</span>
                      </button>

                      <button
                        onClick={copyTracePayload}
                        className="flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-300 text-slate-700 hover:text-cyan-700 text-[11px] shadow-sm font-mono"
                      >
                        {copiedTrace ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedTrace ? 'Copied' : 'JSON'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Gemini AI Analysis Banner */}
                  {aiAnalysis && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-xs font-mono text-purple-900 space-y-1"
                    >
                      <div className="font-bold text-purple-800 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-purple-600" />
                        Google Gemini AI Diagnostic Insight:
                      </div>
                      <p className="text-purple-950 font-sans text-xs leading-relaxed">
                        {aiAnalysis}
                      </p>
                    </motion.div>
                  )}

                  {/* Distributed Timeline Breakdown */}
                  <div className="mt-4 space-y-3">
                    <div className="text-xs font-mono text-slate-500 flex items-center justify-between">
                      <span>DISTRIBUTED SPAN TIMELINE</span>
                      <span className="text-cyan-700 font-bold">{selectedTrace.duration} total</span>
                    </div>

                    <div className="space-y-2.5">
                      {selectedTrace.spans.map((sp, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-800 flex items-center gap-1.5">
                              <ChevronRight className="w-3 h-3 text-slate-400" />
                              {sp.name}
                            </span>
                            <span className="text-slate-600 font-semibold">{sp.duration}</span>
                          </div>
                          
                          {/* Visual progress bar */}
                          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div 
                              className={`h-full ${sp.color} rounded-full transition-all duration-500`}
                              style={{ width: `${Math.min(100, (parseFloat(sp.duration) / parseFloat(selectedTrace.duration)) * 100)}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payload Preview */}
                  <div className="mt-6">
                    <div className="text-xs font-mono text-slate-500 mb-2">CAPTURED REQUEST BODY</div>
                    <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 overflow-x-auto max-h-[140px]">
                      {JSON.stringify(selectedTrace.requestPayload, null, 2)}
                    </pre>
                  </div>
                </div>

                {/* Footer status summary */}
                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    eBPF Kernel Probe verified (Zero dropped buffers)
                  </span>
                  <span>Size: {selectedTrace.size}</span>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: PAYLOAD INSPECTOR & VALIDATOR */}
          {activeTab === 'payload' && (
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[480px] bg-white">
              
              {/* Left Column: Code Editor Input */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 pb-2 border-b border-slate-200">
                  <span>EDIT MOCK REQUEST PAYLOAD (JSON)</span>
                  <span className="text-slate-400">WASM Filter JIT Validator</span>
                </div>

                <textarea
                  value={payloadText}
                  onChange={(e) => setPayloadText(e.target.value)}
                  rows={12}
                  className="w-full p-4 rounded-xl bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900 focus:outline-none focus:border-cyan-500 transition-colors resize-none shadow-inner"
                  placeholder="Paste or type JSON payload here..."
                />

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={testPayloadValidation}
                    disabled={isAnalyzingAi}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white font-bold text-xs font-mono hover:bg-slate-800 active:scale-95 transition-all shadow-md disabled:opacity-50"
                  >
                    {isAnalyzingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    <span>{isAnalyzingAi ? 'Running Gemini AI...' : 'Run WASM & Gemini AI Validation'}</span>
                  </button>
                  <span className="text-xs font-mono text-slate-500">Google Gemini AI Connected</span>
                </div>
              </div>

              {/* Right Column: Validation Output */}
              <div className="lg:col-span-5 bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-slate-500 pb-3 border-b border-slate-200">
                    VALIDATION & PROBE OUTPUT
                  </div>

                  {payloadStatus ? (
                    <div className="mt-4 space-y-4">
                      <div className={`p-3.5 rounded-lg border font-mono text-xs flex items-start gap-3 ${
                        payloadStatus.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
                      }`}>
                        {payloadStatus.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
                        <div>
                          <div className="font-bold">{payloadStatus.msg}</div>
                          <div className="mt-1 text-[11px] text-slate-600">Filter Execution Time: <span className="text-cyan-700 font-bold">{payloadStatus.latency}</span></div>
                        </div>
                      </div>

                      {payloadStatus.aiInsight && (
                        <div className="p-3 rounded-lg bg-purple-50 border border-purple-200 text-xs font-mono text-purple-900">
                          <div className="font-bold text-purple-800 flex items-center gap-1.5 mb-1">
                            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                            Gemini AI Security & Schema Analysis:
                          </div>
                          <p className="font-sans text-xs leading-relaxed text-purple-950">
                            {payloadStatus.aiInsight}
                          </p>
                        </div>
                      )}

                      {payloadStatus.type === 'success' && (
                        <div className="space-y-2">
                          <div className="text-xs font-mono text-slate-500">GENERATED cURL EXPORT</div>
                          <pre className="p-3 rounded-lg bg-slate-900 text-[11px] font-mono text-slate-100 overflow-x-auto">
{`curl -X POST https://api.pulsetrace.dev/v1/ingest \\
  -H "Content-Type: application/json" \\
  -H "X-PulseTrace-Probe: ebpf-v2" \\
  -d '${JSON.stringify(payloadStatus.parsed)}'`}
                          </pre>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="mt-12 text-center text-slate-500 font-mono text-xs">
                      Click "Run WASM & Gemini AI Validation" to run the mock payload through Google Gemini AI.
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500">
                  <span>PII Masking Rule: Active (Auto-redacts SSN/CC)</span>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: eBPF TERMINAL LOGS */}
          {activeTab === 'terminal' && (
            <div className="p-4 sm:p-6 bg-slate-950 font-mono min-h-[480px] flex flex-col justify-between text-slate-100">
              
              <div>
                {/* Log Controls Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 text-xs">
                  
                  {/* Log Filter Pills */}
                  <div className="flex items-center gap-1">
                    {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => setLogFilter(lvl)}
                        className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                          logFilter === lvl ? 'bg-slate-800 text-cyan-400 font-bold border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>

                  {/* Log Search */}
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
                      <input
                        type="text"
                        placeholder="Search logs..."
                        value={logSearch}
                        onChange={(e) => setLogSearch(e.target.value)}
                        className="pl-8 pr-3 py-1 rounded bg-slate-900 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                      />
                    </div>

                    <button
                      onClick={() => setIsStreamingLogs(!isStreamingLogs)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded border text-xs ${
                        isStreamingLogs ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/30' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {isStreamingLogs ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      <span>{isStreamingLogs ? 'Pause Stream' : 'Resume'}</span>
                    </button>
                  </div>

                </div>

                {/* Log Lines Console */}
                <div className="mt-3 space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredLogs.length > 0 ? (
                    filteredLogs.map(log => (
                      <div key={log.id} className="text-xs leading-relaxed flex items-start gap-3 hover:bg-slate-900/80 p-1 rounded transition-colors">
                        <span className="text-slate-500 shrink-0">{log.time}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                          log.level === 'INFO' ? 'bg-blue-950 text-blue-400' :
                          log.level === 'WARN' ? 'bg-amber-950 text-amber-400' :
                          log.level === 'ERROR' ? 'bg-rose-950 text-rose-400' : 'bg-purple-950 text-purple-400'
                        }`}>
                          {log.level}
                        </span>
                        <span className="text-cyan-400 shrink-0 font-semibold">[{log.source}]</span>
                        <span className="text-slate-300 break-all">{log.msg}</span>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center text-slate-500 text-xs">No matching logs found.</div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                <span>Kernel Buffer: RingBuffer (512 MB reserved)</span>
                <span>Events Ingested: {logs.length * 142}</span>
              </div>

            </div>
          )}

          {/* TAB 4: LOAD & LATENCY SIMULATOR */}
          {activeTab === 'stress' && (
            <div className="p-4 sm:p-6 space-y-6 min-h-[480px] bg-white">
              
              {/* Controls & Metrics Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* RPS Slider Input */}
                <div className="md:col-span-7 bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-700 font-semibold">SIMULATED TRAFFIC LOAD (RPS)</span>
                    <span className="text-cyan-700 font-bold text-base">{targetRPS.toLocaleString()} req/s</span>
                  </div>

                  <input
                    type="range"
                    min="500"
                    max="50000"
                    step="500"
                    value={targetRPS}
                    onChange={(e) => setTargetRPS(parseInt(e.target.value))}
                    className="w-full accent-cyan-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>500 req/s (Baseline)</span>
                    <span>25,000 req/s (Peak)</span>
                    <span>50,000 req/s (Stress)</span>
                  </div>
                </div>

                {/* Real-time Stats */}
                <div className="md:col-span-5 grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-xs font-mono text-slate-500">p99 Latency Impact</div>
                    <div className="text-xl font-bold font-mono text-cyan-700 mt-1">
                      {(0.12 + (targetRPS / 50000) * 0.04).toFixed(3)} ms
                    </div>
                    <div className="text-[10px] text-emerald-700 font-semibold mt-1">Under 0.2ms threshold</div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-xs font-mono text-slate-500">eBPF CPU Overhead</div>
                    <div className="text-xl font-bold font-mono text-emerald-700 mt-1">
                      {(0.05 + (targetRPS / 50000) * 0.18).toFixed(2)} %
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1">Single Core</div>
                  </div>
                </div>

              </div>

              {/* Dynamic SVG Performance Plot Chart */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-600">
                  <span>LIVE LATENCY PROFILE VS CPU OVERHEAD</span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-cyan-700 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-600 inline-block"></span> Latency (ms)
                    </span>
                    <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> CPU (%)
                    </span>
                  </div>
                </div>

                {/* Custom SVG Line Chart */}
                <div className="h-[200px] w-full relative">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150">
                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="500" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
                    <line x1="0" y1="75" x2="500" y2="75" stroke="#e2e8f0" strokeDasharray="3 3" />
                    <line x1="0" y1="120" x2="500" y2="120" stroke="#e2e8f0" strokeDasharray="3 3" />

                    {/* Latency line curve */}
                    <path
                      d={`M 0 110 Q 150 ${110 - (targetRPS / 50000) * 20}, 250 ${95 - (targetRPS / 50000) * 35} T 500 ${80 - (targetRPS / 50000) * 45}`}
                      fill="none"
                      stroke="#0891b2"
                      strokeWidth="3"
                    />

                    {/* CPU line curve */}
                    <path
                      d={`M 0 135 Q 150 130, 250 ${130 - (targetRPS / 50000) * 15} T 500 ${120 - (targetRPS / 50000) * 25}`}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
