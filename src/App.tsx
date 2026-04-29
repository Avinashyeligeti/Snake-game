/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col relative selection:bg-cyan-500/30">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{
             backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)',
             backgroundSize: '40px 40px',
             maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 80%)'
           }}
      />
      
      {/* Top Header */}
      <header className="relative z-10 w-full p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
          NEON SNAKE
        </h1>
        <p className="text-cyan-500/70 text-sm font-mono tracking-widest mt-2 uppercase">
          Cybernetic Grid Audio Player
        </p>
      </header>

      {/* Main Game Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
        <SnakeGame />
      </main>

      {/* Bottom Music Player Panel */}
      <footer className="relative z-20 w-full p-4 md:p-8 pb-8">
        <MusicPlayer />
      </footer>
    </div>
  );
}
