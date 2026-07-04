import { useState } from "react";
import DeviceMockup from "./components/DeviceMockup";
import AudioPlayer from "./components/AudioPlayer";
import LockedScreen from "./components/LockedScreen";
import CelebrationScreen from "./components/CelebrationScreen";
import CakeScreen from "./components/CakeScreen";
import SongScreen from "./components/SongScreen";
import LetterScreen from "./components/LetterScreen";
import EndingScreen from "./components/EndingScreen";

type AppStep = "locked" | "celebration" | "cake" | "song" | "letter" | "ending";

export default function App() {
  const [step, setStep] = useState<AppStep>("locked");

  return (
    <DeviceMockup>
      {/* Absolute top controls layer for sound, floating on top of all screens */}
      <AudioPlayer />

      {/* Screen layout transitions */}
      <div className="flex-1 flex flex-col relative w-full h-full overflow-hidden">
        {step === "locked" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-700 ease-out transform translate-y-0 opacity-100">
            <LockedScreen onUnlock={() => setStep("celebration")} />
          </div>
        )}
        
        {step === "celebration" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-750 ease-out transform animate-fade-in opacity-100">
            <CelebrationScreen onContinue={() => setStep("cake")} />
          </div>
        )}

        {step === "cake" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-750 ease-out transform animate-fade-in opacity-100">
            <CakeScreen onContinue={() => setStep("song")} />
          </div>
        )}

        {step === "song" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-750 ease-out transform animate-fade-in opacity-100">
            {/* Add a tiny floating back button to return to cake screen */}
            <button
              onClick={() => setStep("cake")}
              className="absolute bottom-4 left-4 z-40 px-3 py-1.5 rounded-full glass border-white/60 text-[10px] font-bold text-purple-950 flex items-center gap-1 hover:bg-white/50 active:scale-95 transition-all shadow-xs"
              title="See cake again"
            >
              🎂 Back to Cake
            </button>
            <SongScreen onContinue={() => setStep("letter")} />
          </div>
        )}

        {step === "letter" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-750 ease-out transform animate-fade-in opacity-100">
            {/* Add a tiny floating back button to return to song screen */}
            <button
              onClick={() => setStep("song")}
              className="absolute bottom-4 left-4 z-40 px-3 py-1.5 rounded-full glass border-white/60 text-[10px] font-bold text-purple-950 flex items-center gap-1 hover:bg-white/50 active:scale-95 transition-all shadow-xs"
              title="See song again"
            >
              🎵 Back to Song
            </button>
            <LetterScreen onContinue={() => setStep("ending")} />
          </div>
        )}

        {step === "ending" && (
          <div className="absolute inset-0 flex flex-col w-full h-full transition-all duration-750 ease-out transform animate-fade-in opacity-100">
            {/* Add a tiny floating back button to return to letter screen */}
            <button
              onClick={() => setStep("letter")}
              className="absolute bottom-4 left-4 z-40 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-bold text-purple-200 flex items-center gap-1 hover:bg-white/20 active:scale-95 transition-all shadow-xs"
              title="See letter again"
            >
              ✉️ Back to Letter
            </button>
            <EndingScreen onRestart={() => setStep("locked")} />
          </div>
        )}
      </div>
    </DeviceMockup>
  );
}


