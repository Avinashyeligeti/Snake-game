import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Grid Runner',
    artist: 'AI Synthwave Generator',
    url: 'https://www.soundhelix.com/architecture/AudioServer/SoundHelix-Song-1.mp3',
    duration: '06:12'
  },
  {
    id: 2,
    title: 'Cyber Pulse 99',
    artist: 'DeepNet Audio',
    url: 'https://www.soundhelix.com/architecture/AudioServer/SoundHelix-Song-2.mp3',
    duration: '07:05'
  },
  {
    id: 3,
    title: 'Digital Serenity',
    artist: 'Neural Network Tunes',
    url: 'https://www.soundhelix.com/architecture/AudioServer/SoundHelix-Song-3.mp3',
    duration: '05:44'
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          // Autoplay was prevented
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const onTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100 || 0);
    }
  };

  const onEnded = () => {
    playNext();
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-900/60 backdrop-blur-md border border-purple-500/50 rounded-2xl p-4 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={onTimeUpdate}
        onEnded={onEnded}
      />
      
      <div className="flex flex-col sm:flex-row items-center gap-6">
        
        {/* Album Art Placeholder */}
        <div className="w-20 h-20 shrink-0 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-xl shadow-[0_0_10px_rgba(168,85,247,0.5)] flex items-center justify-center animate-pulse-slow">
          <Music className="w-8 h-8 text-white/80" />
        </div>

        {/* Track Info */}
        <div className="flex-1 flex flex-col items-center sm:items-start w-full">
          <h3 className="text-white font-semibold text-lg drop-shadow-[0_0_5px_rgba(255,255,255,0.5)] truncate max-w-[200px] sm:max-w-none">
            {currentTrack.title}
          </h3>
          <p className="text-purple-300 text-sm font-mono tracking-wider truncate mb-3">
            {currentTrack.artist}
          </p>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 shrink-0">
          <button 
            onClick={playPrev}
            className="p-2 text-slate-300 hover:text-cyan-400 transition-colors hover:drop-shadow-[0_0_8px_#22d3ee]"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex flex-col items-center justify-center bg-purple-500/20 border-2 border-purple-400 rounded-full text-purple-300 hover:bg-purple-500 hover:text-white transition-all shadow-[0_0_10px_rgba(168,85,247,0.4)] hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current" />
            )}
          </button>

          <button 
            onClick={playNext}
            className="p-2 text-slate-300 hover:text-cyan-400 transition-colors hover:drop-shadow-[0_0_8px_#22d3ee]"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>

      </div>
    </div>
  );
}
