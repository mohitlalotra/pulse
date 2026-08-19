import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveDemo from './components/InteractiveDemo';
import Architecture from './components/Architecture';
import Benchmarks from './components/Benchmarks';
import OpenTelemetrySpec from './components/OpenTelemetrySpec';
import Features from './components/Features';
import CommandPalette from './components/CommandPalette';
import KonamiEasterEgg from './components/KonamiEasterEgg';
import Footer from './components/Footer';

export default function App() {
  const [themeAccent, setThemeAccent] = useState('cyan');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [simulatedOutage, setSimulatedOutage] = useState(false);
  const [retroCrtActive, setRetroCrtActive] = useState(false);

  const handleOpenSandbox = (e) => {
    e?.preventDefault();
    const sandboxEl = document.getElementById('sandbox');
    if (sandboxEl) {
      sandboxEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSandboxTab = (tabName) => {
    handleOpenSandbox();
  };

  return (
    <div className={`min-h-screen bg-[#FAFAFC] text-slate-900 font-sans selection:bg-cyan-500/20 selection:text-cyan-900 ${retroCrtActive ? 'retro-crt-active' : ''}`}>
      
      {/* Top Navbar */}
      <Navbar 
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        themeAccent={themeAccent}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero 
          onOpenSandbox={handleOpenSandbox}
          themeAccent={themeAccent}
        />

        {/* Interactive Product Demo / Preview */}
        <InteractiveDemo 
          simulatedOutage={simulatedOutage}
          themeAccent={themeAccent}
        />

        {/* eBPF Kernel Architecture */}
        <Architecture />

        {/* Developer Benchmarks & Technical Specs */}
        <Benchmarks />

        {/* OpenTelemetry OTLP Protocol & Exporter Section */}
        <OpenTelemetrySpec />

        {/* Capabilities Grid */}
        <Features />
      </main>

      {/* Footer */}
      <Footer />

      {/* Command Palette Modal (Ctrl + K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTheme={(theme) => setThemeAccent(theme)}
        onToggleOutage={() => setSimulatedOutage(!simulatedOutage)}
        simulatedOutage={simulatedOutage}
        onTriggerKonami={() => setRetroCrtActive(true)}
        onOpenSandboxTab={handleOpenSandboxTab}
      />

      {/* Konami Code Listener (↑ ↑ ↓ ↓ ← → ← → B A) */}
      <KonamiEasterEgg
        active={retroCrtActive}
        onToggle={(val) => setRetroCrtActive(val)}
      />

    </div>
  );
}
