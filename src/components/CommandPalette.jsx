import React, { useState, useEffect } from 'react';
import { 
  Command, Search, Palette, ShieldAlert, Copy, Terminal, 
  Sparkles, ChevronRight, Activity
} from 'lucide-react';

export default function CommandPalette({ 
  isOpen, 
  onClose, 
  onSelectTheme, 
  onToggleOutage, 
  simulatedOutage,
  onTriggerKonami,
  onOpenSandboxTab 
}) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(false);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const COMMANDS = [
    {
      id: 'theme-cyan',
      icon: Palette,
      title: 'Set Theme Accent: Electric Cyan',
      category: 'Appearance',
      action: () => { onSelectTheme('cyan'); onClose(); }
    },
    {
      id: 'theme-purple',
      icon: Palette,
      title: 'Set Theme Accent: Cyber Violet',
      category: 'Appearance',
      action: () => { onSelectTheme('purple'); onClose(); }
    },
    {
      id: 'theme-emerald',
      icon: Palette,
      title: 'Set Theme Accent: Emerald Neon',
      category: 'Appearance',
      action: () => { onSelectTheme('emerald'); onClose(); }
    },
    {
      id: 'theme-amber',
      icon: Palette,
      title: 'Set Theme Accent: Amber Dusk',
      category: 'Appearance',
      action: () => { onSelectTheme('amber'); onClose(); }
    },
    {
      id: 'toggle-outage',
      icon: ShieldAlert,
      title: simulatedOutage ? 'Disable Outage Simulation Mode' : 'Simulate API Outage & 5xx Spikes',
      category: 'Debugging',
      action: () => { onToggleOutage(); onClose(); }
    },
    {
      id: 'tab-traces',
      icon: Activity,
      title: 'Jump to Sandbox: Live Traces Stream',
      category: 'Navigation',
      action: () => { onOpenSandboxTab('traces'); onClose(); }
    },
    {
      id: 'tab-terminal',
      icon: Terminal,
      title: 'Jump to Sandbox: eBPF Logs Console',
      category: 'Navigation',
      action: () => { onOpenSandboxTab('terminal'); onClose(); }
    },
    {
      id: 'copy-install',
      icon: Copy,
      title: 'Copy One-Line Install Script (curl)',
      category: 'Developer Tools',
      action: () => {
        navigator.clipboard.writeText('curl -fsSL https://pulsetrace.dev/install.sh | sh');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        onClose();
      }
    },
    {
      id: 'trigger-konami',
      icon: Sparkles,
      title: 'Activate Konami Retro Synthwave Mode (Easter Egg)',
      category: 'Easter Egg',
      action: () => { onTriggerKonami(); onClose(); }
    }
  ];

  const filteredCommands = COMMANDS.filter(cmd => 
    cmd.title.toLowerCase().includes(query.toLowerCase()) || 
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/40 backdrop-blur-md animate-fade-in">
      
      {/* Backdrop overlay click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Palette Card Modal */}
      <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-cyan-600 shrink-0" />
          <input
            type="text"
            placeholder="Type a command or search actions... (e.g. theme, outage, install)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent font-mono text-sm text-slate-900 focus:outline-none placeholder-slate-400"
          />
          <button 
            onClick={onClose}
            className="p-1 rounded bg-slate-100 text-slate-600 hover:text-slate-900 text-xs font-mono"
          >
            ESC
          </button>
        </div>

        {/* Commands List */}
        <div className="p-2 overflow-y-auto space-y-1">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-cyan-600 group-hover:text-cyan-700 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-medium font-mono text-slate-800 group-hover:text-cyan-700">
                        {cmd.title}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500">{cmd.category}</div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 group-hover:translate-x-0.5 transition-all" />
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">
              No matching commands found. Try "theme", "outage", or "install".
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-1.5">
            <Command className="w-3 h-3 text-cyan-600" />
            <span>Developer Command Palette</span>
          </div>
          <span>Use Arrow Keys or Click to select</span>
        </div>

      </div>
    </div>
  );
}
