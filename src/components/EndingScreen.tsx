import { RefreshCw } from "lucide-react";

interface EndingScreenProps {
  onRestart: () => void;
}

export default function EndingScreen({ onRestart }: EndingScreenProps) {
  return (
    <div className="relative flex-1 flex flex-col items-center justify-center px-6 z-20 bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 text-white">
      <button
        onClick={onRestart}
        className="w-full max-w-xs py-4 px-6 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-white font-extrabold tracking-wider text-sm hover:bg-white/25 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
      >
        <RefreshCw className="w-4 h-4 text-purple-200 animate-spin-slow" />
        <span>Replay Story</span>
      </button>
    </div>
  );
}
