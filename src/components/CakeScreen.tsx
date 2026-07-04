import { useState, useEffect } from "react";
import { Sparkles as SparklesIcon, Heart, Star, Sparkle, Wind, RefreshCw, ArrowRight } from "lucide-react";
import Sparkles from "./Sparkles";

interface CakeScreenProps {
  onContinue: () => void;
}

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speedY: number;
  speedX: number;
  rotation: number;
  rotSpeed: number;
}

export default function CakeScreen({ onContinue }: CakeScreenProps) {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]); // 5 glorious candles
  const [isBlown, setIsBlown] = useState(false);
  const [isBlowing, setIsBlowing] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [wishesCount, setWishesCount] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);

  // Countdown Timer Logic
  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCountdown(null);
      setIsBlowing(true);
      
      // Gentle wind/blowing delay, then blow out for cute effect
      setTimeout(() => {
        setCandlesLit((prev) => {
          const next = [...prev];
          return next.map(() => false);
        });
        setIsBlown(true);
        setIsBlowing(false);
        triggerConfettiExplosion();
        setWishesCount((prev) => prev + 1);
      }, 650);
    }
  }, [countdown]);

  // Generate confetti for the explosion
  const triggerConfettiExplosion = () => {
    const colors = ["#d8b4fe", "#f472b6", "#a5b4fc", "#fbcfe8", "#ffffff", "#e9d5ff", "#fef08a"];
    const explosion: ConfettiPiece[] = Array.from({ length: 65 }).map((_, i) => ({
      id: i + Date.now(),
      x: Math.random() * 320 + 30, // keep inside frame mostly
      y: Math.random() * 200 + 150, // around the cake
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 5,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 6,
    }));
    setConfetti((prev) => [...prev, ...explosion]);
  };

  // Falling confetti logic
  useEffect(() => {
    if (confetti.length === 0) return;
    const interval = setInterval(() => {
      setConfetti((prev) =>
        prev
          .map((c) => ({
            ...c,
            y: c.y + c.speedY,
            x: c.x + c.speedX,
            rotation: c.rotation + c.rotSpeed,
          }))
          .filter((c) => c.y < 850)
      );
    }, 16);
    return () => clearInterval(interval);
  }, [confetti]);

  const handleBlowCandles = () => {
    if (isBlown || countdown !== null) return;
    setCountdown(3);
  };

  const handleTapCandle = (index: number) => {
    if (!candlesLit[index]) return;
    setCandlesLit((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((lit) => !lit)) {
        setIsBlown(true);
        triggerConfettiExplosion();
        setWishesCount((prev) => prev + 1);
      }
      return next;
    });
  };

  const handleResetCake = () => {
    setCandlesLit([true, true, true, true, true]);
    setIsBlown(false);
    setIsBlowing(false);
    setCountdown(null);
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-8 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF]">
      
      {/* Sparkles background */}
      <Sparkles intensity="magical" />

      {/* Confetti Explosion Layer */}
      {confetti.map((c) => (
        <div
          key={c.id}
          className="absolute rounded-xs pointer-events-none z-50 transition-transform"
          style={{
            top: `${c.y}px`,
            left: `${c.x}px`,
            width: `${c.size}px`,
            height: `${c.size}px`,
            backgroundColor: c.color,
            transform: `rotate(${c.rotation}deg)`,
            opacity: 0.95,
          }}
        />
      ))}

      {/* Header section */}
      <div className="text-center space-y-2 select-none z-30 mt-4">
        <h1 className="text-3xl font-extrabold font-serif text-purple-950 tracking-tight leading-none glow-text pt-2">
          Make a Wish
        </h1>
        <p className="text-xs font-semibold text-purple-800/80 max-w-[250px] mx-auto leading-relaxed">
          Take a deep breath, make a beautiful birthday wish, and blow out the candles.
        </p>
      </div>

      {/* Giant 2-Layer Birthday Cake in Center */}
      <div className="my-auto z-20 flex flex-col items-center justify-center relative select-none">
        
        {/* Floating Halo Glow */}
        <div className="absolute w-64 h-64 bg-purple-200/40 rounded-full blur-3xl pointer-events-none animate-pulse-slow -z-10" />

        {/* 1. Candles Row */}
        <div className="flex justify-center gap-4 h-16 relative z-30 mb-[-4px]">
          {[0, 1, 2, 3, 4].map((i) => {
            const isLit = candlesLit[i];
            return (
              <button
                key={i}
                onClick={() => handleTapCandle(i)}
                disabled={!isLit}
                className="flex flex-col items-center group relative cursor-pointer outline-none select-none"
                style={{
                  transform: `translateY(${i === 0 || i === 4 ? "8px" : i === 1 || i === 3 ? "2px" : "0px"})`,
                }}
              >
                {/* Flame effect */}
                {isLit ? (
                  <div className="relative">
                    {/* Outer fire blur */}
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-6 h-8 bg-amber-400/30 rounded-full filter blur-[4px] animate-pulse" />
                    {/* Real flame gradient */}
                    <div className="w-4 h-6 bg-gradient-to-t from-red-500 via-amber-400 to-yellow-100 rounded-full animate-[bounce_1.4s_infinite] shadow-sm transform origin-bottom hover:scale-110 transition-transform" />
                    {/* Sparkle star */}
                    <Sparkle className="w-2.5 h-2.5 text-white absolute -top-1.5 left-1 animate-ping opacity-70" />
                  </div>
                ) : (
                  <div className="h-6 w-1 flex items-center justify-center">
                    {/* Tiny smoke particle */}
                    <div className="w-1.5 h-1.5 bg-black/10 rounded-full animate-fade-out" />
                  </div>
                )}
                {/* Candle Stick */}
                <div className={`w-3 h-10 bg-gradient-to-b ${
                  i % 2 === 0 ? "from-pink-300 via-pink-400 to-pink-300" : "from-purple-300 via-purple-400 to-purple-300"
                } rounded-t-sm shadow-md relative mt-1`}>
                  {/* Diagonal candy stripes */}
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.45)_25%,rgba(255,255,255,0.45)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.45)_75%)] bg-[length:10px_10px]" />
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. Birthday Cake Body (Two Magnificent Layers) */}
        <div className="relative w-56 flex flex-col items-center">
          
          {/* TOP LAYER (Lavish strawberry frosting with white drizzle cream) */}
          <div className="w-44 h-18 bg-gradient-to-r from-white via-pink-50 to-white rounded-2xl shadow-[0_15px_30px_rgba(138,77,255,0.3),_0_0_25px_rgba(255,255,255,0.9)] border-2 border-white relative z-20 flex flex-col justify-between overflow-hidden">
            
            {/* White dripping icing cream on top border */}
            <div className="absolute top-0 left-0 right-0 h-4 bg-white rounded-b-xl flex justify-around items-end px-4 z-20">
              <div className="w-4 h-2 bg-white rounded-b-full shadow-xs" />
              <div className="w-3 h-3 bg-white rounded-b-full shadow-xs" />
              <div className="w-5 h-2.5 bg-white rounded-b-full shadow-xs" />
              <div className="w-3 h-2 bg-white rounded-b-full shadow-xs" />
              <div className="w-4 h-3 bg-white rounded-b-full shadow-xs" />
            </div>

            {/* Cake decorative macarons / berries inside */}
            <div className="flex-1 flex items-center justify-around px-4 pt-4 relative">
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-400 animate-pulse animate-[pulse_1s_infinite]" />
              <div className="w-2.5 h-2.5 rounded-full bg-purple-300 shadow-inner" />
              <Heart className="w-3.5 h-3.5 text-purple-400 fill-purple-300 animate-pulse" style={{ animationDelay: "0.5s" }} />
              <div className="w-2.5 h-2.5 rounded-full bg-pink-300 shadow-inner" />
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-400 animate-pulse" style={{ animationDelay: "1s" }} />
            </div>

            {/* Middle layer biscuit crust line */}
            <div className="h-1.5 bg-pink-200 w-full" />
          </div>

          {/* BOTTOM LAYER (Lavish lavender cream layer with starry confetti decorations) */}
          <div className="w-56 h-24 bg-gradient-to-r from-[#DFD2FF] via-white to-[#F9F6FF] rounded-2xl shadow-[0_20px_40px_rgba(79,45,138,0.4),_0_0_35px_rgba(156,123,255,0.65)] border-2 border-white/95 -mt-2.5 relative z-10 flex flex-col justify-between overflow-hidden">
            
            {/* Big pink hearts frosting decoration */}
            <div className="absolute top-1 left-0 right-0 h-5 bg-pink-100/50 flex justify-around px-6 items-center z-10">
              <Star className="w-2 h-2 text-pink-400 fill-pink-300" />
              <Star className="w-2 h-2 text-purple-400 fill-purple-300" />
              <Star className="w-2 h-2 text-indigo-400 fill-indigo-300" />
              <Star className="w-2 h-2 text-pink-400 fill-pink-300" />
              <Star className="w-2 h-2 text-purple-400 fill-purple-300" />
            </div>

            {/* Cake clean details (only decorative hearts and stars) */}
            <div className="flex-1 flex items-center justify-center gap-2 pt-5">
              <Heart className="w-4.5 h-4.5 text-pink-400 fill-pink-300 animate-pulse drop-shadow-[0_0_6px_rgba(244,114,182,0.6)]" />
              <Star className="w-3 h-3 text-purple-400 fill-purple-300 animate-pulse" style={{ animationDelay: "0.3s" }} />
              <Heart className="w-4.5 h-4.5 text-purple-400 fill-purple-300 animate-pulse" style={{ animationDelay: "0.6s" }} />
            </div>

            {/* Bottom biscuit layer cream */}
            <div className="h-2 bg-purple-200 w-full" />
          </div>

          {/* A soft elegant shadow under the cake instead of the thin horizontal pedestal plate/line */}
          <div className="w-48 h-3 bg-purple-950/20 rounded-full filter blur-md mt-2" />
        </div>

      </div>

      {/* Floating Sparkles when Blown Out */}
      {isBlown && (
        <div className="absolute inset-0 pointer-events-none z-40">
          <Sparkle className="absolute top-1/4 left-1/4 w-5 h-5 text-yellow-300 fill-yellow-200 animate-ping" />
          <Sparkle className="absolute top-1/3 right-1/4 w-4 h-4 text-white animate-pulse" style={{ animationDelay: "0.5s" }} />
          <Sparkle className="absolute bottom-1/3 left-1/3 w-6 h-6 text-purple-300 animate-bounce" style={{ animationDelay: "1s" }} />
          <Sparkle className="absolute bottom-1/4 right-1/3 w-5 h-5 text-pink-300 animate-ping" style={{ animationDelay: "1.5s" }} />
        </div>
      )}

      {/* Blowing wind indicator or state feedback */}
      <div className="h-12 flex items-center justify-center z-30">
        {countdown !== null ? (
          <div className="flex items-center gap-2.5 text-purple-950 bg-white/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/60 shadow-md">
            <Wind className="w-4 h-4 animate-spin-slow text-purple-600" />
            <span className="text-xs font-bold">Blowing in {countdown}... 🌬️</span>
          </div>
        ) : isBlowing ? (
          <div className="flex items-center gap-2 text-purple-800 animate-pulse bg-white/75 px-4 py-1.5 rounded-full border border-purple-200/50 shadow-xs">
            <Wind className="w-4 h-4 animate-spin-slow text-purple-600" />
            <span className="text-xs font-bold">Fuuuuh... Blowing the candles! 🌬️</span>
          </div>
        ) : isBlown ? (
          /* No text or confirmation message displayed, keeping it clean as requested */
          null
        ) : (
          <p className="text-[11px] font-semibold text-purple-900/60 italic">
            Make a silent wish first, then click "Blow Candles"
          </p>
        )}
      </div>

      {/* Action Button Section */}
      <div className="space-y-4 z-30 select-none">
        
        {/* Blow / Relight Button */}
        {!isBlown ? (
          <button
            onClick={handleBlowCandles}
            disabled={isBlowing || countdown !== null}
            className={`w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-500 to-pink-500 text-white font-bold tracking-wide hover:opacity-95 cursor-pointer glow-btn glow-btn-active active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Wind className="w-5 h-5 animate-pulse" />
            <span>Blow Candles</span>
          </button>
        ) : (
          <div className="flex gap-2.5">
            {/* Relight button */}
            <button
              onClick={handleResetCake}
              className="py-4 px-5 rounded-2xl glass hover:bg-white/50 active:bg-white/80 border border-white/60 text-purple-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm"
              title="Light again"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Relight
            </button>

            {/* Proceed to final surprise button */}
            <button
              onClick={onContinue}
              className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold tracking-wide hover:opacity-95 cursor-pointer glow-btn glow-btn-active active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              <span>Continue 💜</span>
              <ArrowRight className="w-4 h-4 text-white animate-bounce-horizontal" />
            </button>
          </div>
        )}

      </div>

      {/* Beautiful cinematic countdown overlay */}
      {countdown !== null && (
        <div className="absolute inset-0 bg-[#4F2D8A]/20 backdrop-blur-[3px] z-50 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-4">
            <div 
              key={countdown} 
              className="text-[130px] font-black text-white leading-none drop-shadow-[0_10px_35px_rgba(138,77,255,0.85)] select-none animate-scale-up-fast"
            >
              {countdown}
            </div>
            <p className="text-white text-xs font-bold tracking-widest uppercase bg-[#4F2D8A]/50 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 shadow-lg animate-pulse">
              Ready to blow... 🌬️
            </p>
          </div>
        </div>
      )}

      {/* CSS Styles injection for custom countdown animations */}
      <style>{`
        @keyframes scaleUpFast {
          0% {
            transform: scale(0.4);
            opacity: 0;
          }
          40% {
            transform: scale(1.15);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-scale-up-fast {
          animation: scaleUpFast 0.85s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

    </div>
  );
}
