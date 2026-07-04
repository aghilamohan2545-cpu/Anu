import { useState } from "react";
import { Sparkles as SparklesIcon, Heart, HelpCircle, Lock, Sparkle } from "lucide-react";
import Sparkles from "./Sparkles";

interface LockedScreenProps {
  onUnlock: () => void;
}

export default function LockedScreen({ onUnlock }: LockedScreenProps) {
  const [pin, setPin] = useState<string[]>([]);
  const [isError, setIsError] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [shake, setShake] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const CORRECT_PASSCODE = "0507";

  const handleKeyPress = (num: string) => {
    if (isUnlocking) return;
    if (pin.length < 4) {
      setPin((prev) => [...prev, num]);
      setIsError(false);
      setErrorMessage("");
    }
  };

  const handleBackspace = () => {
    if (isUnlocking) return;
    setPin((prev) => prev.slice(0, -1));
    setIsError(false);
    setErrorMessage("");
  };

  const handleNextClick = () => {
    if (isUnlocking) return;
    const enteredPin = pin.join("");
    
    if (enteredPin === CORRECT_PASSCODE) {
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 550);
    } else {
      // Trigger error message and vibration
      setIsError(true);
      setErrorMessage("Oops... try again, bae 💜");
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setPin([]); // reset PIN
      }, 700);
    }
  };

  return (
    <div 
      id="locked-screen" 
      className={`relative flex-1 flex flex-col justify-center items-center px-4 py-8 md:py-16 z-20 min-h-screen bg-gradient-to-tr from-[#EAD8FF] via-[#DCC8FF] via-[#CBA7FF] to-[#EAD8FF] w-full selection:bg-purple-200 shadow-[inset_0_0_100px_rgba(138,77,255,0.15)] overflow-hidden transition-all duration-500 ease-in-out ${
        isUnlocking ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      
      {/* Background Sparkles & Twinkles */}
      <Sparkles intensity="magical" />

      {/* Layered luxury background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        
        {/* Glowing Purple Vignette Layer */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#8A4DFF]/5 to-[#4F2D8A]/15 mix-blend-multiply" />
        
        {/* Subtle glass reflection sheet across the screen */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 transform -skew-y-12 pointer-events-none" />

        {/* Floating Bokeh Lights & Dreamy Blurred Purple Blobs */}
        <div className="absolute top-10 left-[12%] w-56 h-56 bg-[#C7B4FF]/25 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute top-1/4 right-[8%] w-72 h-72 bg-[#EAD8FF]/30 rounded-full blur-3xl animate-float-medium" />
        <div className="absolute bottom-1/4 left-[5%] w-64 h-64 bg-[#8A4DFF]/20 rounded-full blur-3xl animate-float-fast" />
        <div className="absolute bottom-10 right-[12%] w-48 h-48 bg-[#9C7BFF]/25 rounded-full blur-3xl animate-float-slow" />
        
        {/* Dreamy Soft Blurred Hearts */}
        <div className="absolute top-[18%] right-[25%] text-[#9C7BFF]/40 text-5xl blur-[1px] animate-float-slow">💜</div>
        <div className="absolute bottom-[28%] left-[20%] text-[#8A4DFF]/40 text-4xl blur-[2px] animate-float-medium">💜</div>
        <div className="absolute top-[55%] right-[15%] text-[#9C7BFF]/30 text-3xl blur-[1px] animate-float-fast">✨</div>
        <div className="absolute top-[12%] left-[28%] text-[#C7B4FF]/40 text-2xl blur-[1px] animate-float-medium">✦</div>

        {/* Scattered tiny decorative elements outside the main interactive area */}
        <div className="absolute top-12 left-12 text-[#9C7BFF]/50 text-sm animate-pulse">✦</div>
        <div className="absolute top-16 right-16 text-[#C7B4FF]/50 text-lg animate-bounce">🎈</div>
        <div className="absolute bottom-16 left-16 text-[#9C7BFF]/50 text-lg animate-pulse">✦</div>
        <div className="absolute bottom-12 right-12 text-[#8A4DFF]/40 text-sm animate-bounce">🌸</div>
      </div>

      {/* Main Elements (sitting directly on the background without enclosing box) */}
      <div className="w-full max-w-md flex flex-col items-center justify-center space-y-7 md:space-y-9 z-30 relative transition-all duration-500 px-4">

        {/* Header section */}
        <div className="text-center space-y-3.5 select-none w-full relative flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-purple-200/30 text-xs text-purple-800 font-semibold animate-float-fast shadow-xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#9C7BFF] fill-purple-400 animate-pulse" />
            <span>Made for you with love</span>
          </div>
          
          <div className="relative pt-1 flex flex-col items-center">
            {/* Sparkle decorative icons */}
            <Sparkle className="absolute -top-3 -left-5 w-4 h-4 text-[#9C7BFF] fill-purple-300 animate-pulse drop-shadow-[0_0_8px_rgba(156,123,255,0.6)]" />
            <Sparkle className="absolute -bottom-1 -right-6 w-3.5 h-3.5 text-[#C7B4FF] fill-purple-200 animate-pulse drop-shadow-[0_0_8px_rgba(199,180,255,0.6)]" style={{ animationDelay: "0.5s" }} />

            <h1 className="font-serif tracking-wider leading-relaxed text-center drop-shadow-[0_4px_12px_rgba(156,123,255,0.35)]">
              <span className="block text-2xl md:text-3xl font-semibold bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] bg-clip-text text-transparent">
                Only My
              </span>
              <span className="block text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] bg-clip-text text-transparent my-1">
                Favourite Person
              </span>
              <span className="block text-2xl md:text-3xl font-semibold bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] bg-clip-text text-transparent">
                Can Enter
              </span>
            </h1>
          </div>
        </div>

        {/* PIN Box Center area */}
        <div className="flex flex-col items-center justify-center space-y-4 w-full">
          
          {/* Passcode indicators with soft glassmorphism & glowing outline */}
          <div 
            className={`flex justify-center gap-4 py-1.5 px-5 rounded-2xl transition-all duration-300 ${
              shake ? "animate-[bounce_0.2s_ease-in-out_infinite]" : ""
            }`}
          >
            {[0, 1, 2, 3].map((index) => {
              const hasValue = pin[index] !== undefined;
              return (
                <div
                  key={index}
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    hasValue 
                      ? "bg-white/85 backdrop-blur-md scale-105 border-2 border-[#9C7BFF] shadow-[0_0_18px_rgba(156,123,255,0.55)] animate-[pulse_1.5s_infinite]" 
                      : "bg-white/40 backdrop-blur-md border border-[#9C7BFF]/40 shadow-[0_0_10px_rgba(156,123,255,0.2)] scale-100"
                  } ${isError ? "border-red-400 shadow-[0_0_12px_rgba(239,68,68,0.5)]" : ""}`}
                >
                  {hasValue ? (
                    <Heart 
                      className="w-4 h-4 text-[#8A4DFF] fill-[#8A4DFF] animate-pulse drop-shadow-[0_0_8px_rgba(138,77,255,0.85)]" 
                      style={{ animationDuration: "1s" }}
                    />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#4F2D8A]/30" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Dynamic Warning or Clue prompt */}
          <div className="h-14 flex items-center justify-center select-none w-full px-4 text-center">
            {errorMessage ? (
              <p className="text-xs md:text-sm font-semibold text-[#4F2D8A] animate-pulse bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#9C7BFF]/30 shadow-xs">
                {errorMessage}
              </p>
            ) : showHint ? (
              <div className="relative bg-white/20 border border-[#9C7BFF]/30 backdrop-blur-lg px-5 py-2.5 rounded-2xl shadow-[0_8px_32px_rgba(156,123,255,0.15)] animate-fade-in max-w-[340px] mx-auto text-center leading-relaxed">
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white/20 rotate-45 border-t border-l border-[#9C7BFF]/30 backdrop-blur-lg" />
                <p className="text-xs md:text-sm font-semibold text-[#4F2D8A]">
                  Someone I love was born on this day. 💜
                </p>
              </div>
            ) : (
              <button 
                onClick={() => setShowHint(true)}
                className="text-xs md:text-sm font-medium text-purple-800/80 hover:text-purple-950 flex items-center gap-1.5 hover:underline transition cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#9C7BFF] drop-shadow-[0_0_5px_rgba(156,123,255,0.5)] animate-pulse shrink-0" />
                Need a little clue?
              </button>
            )}
          </div>
        </div>

        {/* Soft Purple Rounded Keypad */}
        <div className="w-full max-w-[280px]">
          <div className="grid grid-cols-3 gap-3">
            {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num)}
                className="h-12 rounded-2xl bg-gradient-to-b from-white/20 to-purple-100/5 hover:from-white/30 hover:to-purple-100/10 border border-purple-200/30 backdrop-blur-md text-[#4F2D8A] font-semibold text-lg flex items-center justify-center transition-all duration-150 hover:scale-98 hover:shadow-[0_0_15px_rgba(156,123,255,0.3)] active:scale-95 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_4px_12px_rgba(156,123,255,0.05)] cursor-pointer"
              >
                {num}
              </button>
            ))}
            
            {/* Back key */}
            <button
              onClick={handleBackspace}
              className="h-12 rounded-2xl bg-gradient-to-b from-white/20 to-purple-100/5 hover:from-white/30 hover:to-purple-100/10 border border-purple-200/30 backdrop-blur-md text-[#4F2D8A]/80 font-semibold text-[11px] flex items-center justify-center transition-all duration-150 hover:scale-98 hover:shadow-[0_0_15px_rgba(156,123,255,0.3)] active:scale-95 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_4px_12px_rgba(156,123,255,0.05)] cursor-pointer"
            >
              Delete
            </button>

            {/* 0 key */}
            <button
              onClick={() => handleKeyPress("0")}
              className="h-12 rounded-2xl bg-gradient-to-b from-white/20 to-purple-100/5 hover:from-white/30 hover:to-purple-100/10 border border-purple-200/30 backdrop-blur-md text-[#4F2D8A] font-semibold text-lg flex items-center justify-center transition-all duration-150 hover:scale-98 hover:shadow-[0_0_15px_rgba(156,123,255,0.3)] active:scale-95 shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_4px_12px_rgba(156,123,255,0.05)] cursor-pointer"
            >
              0
            </button>

            {/* Next / Submit Key (Beautiful glowing crystal heart-shaped button) */}
            <button
              onClick={handleNextClick}
              className={`h-12 rounded-2xl bg-gradient-to-br from-[#7B4DFF] to-[#9F6FFF] hover:brightness-105 text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(156,123,255,0.45)] hover:shadow-[0_0_25px_rgba(156,123,255,0.6)] border border-[#C7B4FF]/30 cursor-pointer relative animate-[pulse_2.5s_infinite] ${
                isUnlocking ? "scale-110 brightness-110 shadow-[0_0_35px_rgba(156,123,255,0.85)]" : ""
              }`}
              title="Next page"
            >
              {/* Glass highlight overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-2xl pointer-events-none" />
              
              <Heart className={`w-6 h-6 text-white fill-white animate-pulse ${isUnlocking ? "animate-ping scale-125" : ""}`} />
              
              {/* Sparkle decals on the button itself */}
              <div className="absolute top-1 right-1 text-purple-200/55 text-[8px] animate-pulse">✦</div>
              <div className="absolute bottom-1 left-2 text-purple-300/45 text-[6px] animate-bounce">✦</div>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
