import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX, Play, Pause } from "lucide-react";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);

  // Happy Birthday notes and durations (in seconds)
  // [note, duration, octave]
  const melody = [
    { note: "G", dur: 0.35, oct: 4 },
    { note: "G", dur: 0.15, oct: 4 },
    { note: "A", dur: 0.5, oct: 4 },
    { note: "G", dur: 0.5, oct: 4 },
    { note: "C", dur: 0.5, oct: 5 },
    { note: "B", dur: 1.0, oct: 4 },

    { note: "G", dur: 0.35, oct: 4 },
    { note: "G", dur: 0.15, oct: 4 },
    { note: "A", dur: 0.5, oct: 4 },
    { note: "G", dur: 0.5, oct: 4 },
    { note: "D", dur: 0.5, oct: 5 },
    { note: "C", dur: 1.0, oct: 5 },

    { note: "G", dur: 0.35, oct: 4 },
    { note: "G", dur: 0.15, oct: 4 },
    { note: "G", dur: 0.5, oct: 5 },
    { note: "E", dur: 0.5, oct: 5 },
    { note: "C", dur: 0.5, oct: 5 },
    { note: "B", dur: 0.5, oct: 4 },
    { note: "A", dur: 0.8, oct: 4 },

    { note: "F", dur: 0.35, oct: 5 },
    { note: "F", dur: 0.15, oct: 5 },
    { note: "E", dur: 0.5, oct: 5 },
    { note: "C", dur: 0.5, oct: 5 },
    { note: "D", dur: 0.5, oct: 5 },
    { note: "C", dur: 1.2, oct: 5 },
  ];

  // Map of note names to base frequency (Octave 4)
  const freqs: { [key: string]: number } = {
    C: 261.63,
    "C#": 277.18,
    D: 293.66,
    "D#": 311.13,
    E: 329.63,
    F: 349.23,
    "F#": 369.99,
    G: 392.0,
    "G#": 415.3,
    A: 440.0,
    "A#": 466.16,
    B: 493.88,
  };

  const getFreq = (note: string, octave: number) => {
    const baseFreq = freqs[note];
    if (!baseFreq) return 440;
    return baseFreq * Math.pow(2, octave - 4);
  };

  // Play a single music box tone
  const playTone = (freq: number, duration: number, time: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Oscillator
    const osc = ctx.createOscillator();
    // A cute, warm chime timbre: triangle wave with subtle sine overlay
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, time);

    // Filter to soften the high notes
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1200, time);

    // Gain envelope (Plucky music box shape)
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(0, time);
    // Instant attack
    gainNode.gain.linearRampToValueAtTime(0.25, time + 0.01);
    // Exponential decay (Music Box resonance)
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration + 0.8);

    // Connect nodes
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + duration + 0.9);

    // Play a gentle backing harmony/arpeggio for extra cozy atmosphere!
    if (Math.random() > 0.4) {
      const harmOsc = ctx.createOscillator();
      harmOsc.type = "triangle";
      // Perfect fifth or third below
      const harmFreq = freq / 1.5; 
      harmOsc.frequency.setValueAtTime(harmFreq, time + 0.05);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0, time + 0.05);
      harmGain.gain.linearRampToValueAtTime(0.06, time + 0.07);
      harmGain.gain.exponentialRampToValueAtTime(0.001, time + duration + 1.2);

      harmOsc.connect(harmGain);
      harmGain.connect(ctx.destination);

      harmOsc.start(time + 0.05);
      harmOsc.stop(time + duration + 1.3);
    }
  };

  const startMusic = () => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtxClass();
    }

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    setIsPlaying(true);
    playNextNote();
  };

  const playNextNote = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || ctx.state === "suspended") return;

    const currentNote = melody[noteIndexRef.current];
    const freq = getFreq(currentNote.note, currentNote.oct);
    const duration = currentNote.dur;

    // Play the note immediately
    playTone(freq, duration, ctx.currentTime);

    // Schedule next note
    const delay = (duration + 0.15) * 1000;
    timerRef.current = window.setTimeout(() => {
      noteIndexRef.current = (noteIndexRef.current + 1) % melody.length;
      playNextNote();
    }, delay);
  };

  const stopMusic = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="absolute top-14 right-4 z-40">
      <button
        onClick={togglePlayback}
        className={`w-10 h-10 rounded-full flex items-center justify-center glass border border-white/60 shadow-md transition-all duration-300 group ${
          isPlaying
            ? "bg-purple-200/50 text-purple-700 animate-pulse-slow"
            : "bg-white/40 text-purple-950 hover:bg-white/60"
        }`}
        title={isPlaying ? "Mute music" : "Play cozy birthday song"}
      >
        {isPlaying ? (
          <div className="relative flex items-center justify-center">
            <Volume2 className="w-5 h-5 absolute animate-spin-slow text-purple-600/30" />
            <Pause className="w-4 h-4 text-purple-700" />
          </div>
        ) : (
          <Play className="w-4 h-4 text-purple-950 translate-x-[1px]" />
        )}
      </button>

      {/* Floating soundwave feedback */}
      {isPlaying && (
        <div className="absolute right-0 top-12 flex gap-0.5 justify-center items-end h-4 w-10">
          <span className="w-0.5 h-1 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
          <span className="w-0.5 h-3 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
          <span className="w-0.5 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          <span className="w-0.5 h-4 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
          <span className="w-0.5 h-1 bg-pink-300 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
        </div>
      )}
    </div>
  );
}
