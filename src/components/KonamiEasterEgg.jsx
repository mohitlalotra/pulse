import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, X, Zap, Terminal } from 'lucide-react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight', 
  'b', 'a'
];

export default function KonamiEasterEgg({ active, onToggle }) {
  const [inputSequence, setInputSequence] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      setInputSequence((prev) => {
        const updated = [...prev, key].slice(-KONAMI_CODE.length);
        
        // Check if sequence matches Konami code
        if (updated.length === KONAMI_CODE.length) {
          const isMatch = updated.every((val, index) => val.toLowerCase() === KONAMI_CODE[index].toLowerCase());
          if (isMatch) {
            onToggle(true);
            setShowToast(true);
            return [];
          }
        }
        return updated;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onToggle]);

  return (
    <>
      {/* Secret Toast Notification Banner */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-gradient-to-r from-purple-900 via-pink-900 to-rose-950 border border-purple-500/50 shadow-2xl text-white max-w-md animate-bounce">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  EASTER EGG UNLOCKED!
                </div>
                <div className="text-sm font-bold mt-0.5">Retro Cyberpunk CRT Mode</div>
                <div className="text-xs text-purple-200 mt-1 font-mono">
                  Konami Code sequence detected (↑ ↑ ↓ ↓ ← → ← → B A). CRT grid scanlines activated!
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowToast(false)}
              className="p-1 rounded bg-purple-950/60 hover:bg-purple-900 text-purple-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Retro Active Badge Indicator */}
      {active && (
        <div className="fixed bottom-6 left-6 z-50 px-3 py-1.5 rounded-full bg-pink-950/90 border border-pink-500/50 text-pink-300 text-xs font-mono flex items-center gap-2 shadow-xl backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
          </span>
          <span>RETRO CRT DEV MODE ON</span>
          <button 
            onClick={() => onToggle(false)} 
            className="ml-2 underline text-pink-400 hover:text-white"
          >
            Turn Off
          </button>
        </div>
      )}
    </>
  );
}
