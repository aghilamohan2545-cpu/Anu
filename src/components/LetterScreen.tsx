import { useState, useRef } from "react";
import { Heart, Star, Sparkles as SparkleIcon, ArrowRight, Mail, X } from "lucide-react";
import Sparkles from "./Sparkles";

interface LetterScreenProps {
  onContinue: () => void;
}

export default function LetterScreen({ onContinue }: LetterScreenProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-8 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF]">
      
      {/* Sparkles background */}
      <Sparkles intensity="magical" />

      {/* Scrapbook floating hearts background layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-8 text-purple-400 text-xl animate-float-slow opacity-60">💜</div>
        <div className="absolute top-1/3 right-10 text-purple-500 text-sm animate-float-medium opacity-50">🌸</div>
        <div className="absolute bottom-1/4 left-12 text-purple-300 text-lg animate-float-fast opacity-60">💜</div>
        <div className="absolute bottom-1/3 right-12 text-purple-400 text-xl animate-float-slow opacity-70">✦</div>
      </div>

      {/* Header section - Page label removed as requested */}
      <div className="text-center space-y-1 select-none z-30 mt-6 shrink-0">
        <h1 className="text-3xl font-extrabold font-serif text-purple-950 tracking-tight leading-none glow-text pt-2">
          A Letter for My Love 💜
        </h1>
        <p className="text-xs font-semibold text-purple-800/80">
          made with love
        </p>
      </div>

      {/* Interactive Scrapbook Envelope Center Area */}
      <div className="my-auto z-20 flex flex-col items-center justify-center w-full relative min-h-[360px]">
        
        {/* Envelope Container with paper texture and shadows */}
        <div className="relative w-full max-w-[290px] h-[300px] flex items-center justify-center">
          
          {/* Handwritten Letter Sliding Out / Expanding */}
          <div 
            className={`absolute rounded-3xl transition-all duration-1000 ease-in-out flex flex-col ${
              isOpen 
                ? "w-[90vw] sm:w-[85vw] max-w-[380px] h-[65vh] max-h-[500px] bg-[#fbf8eb] p-6 sm:p-8 shadow-2xl border border-yellow-100/70 z-50 translate-y-[-10px] scale-100 rotate-0 opacity-100" 
                : "w-[265px] h-[170px] bg-amber-50 p-5 shadow-lg border border-yellow-100/60 z-10 translate-y-2 opacity-0 pointer-events-none scale-95"
            }`}
            style={{
              backgroundImage: "radial-gradient(#f0e6d2 1px, transparent 0), linear-gradient(#fbf8eb 96%, #e2d9c4 96%)",
              backgroundSize: "20px 20px, 100% 28px",
              lineHeight: "28px"
            }}
          >
            {/* Scrapbook Washi Tape at the top of the letter */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-purple-200/60 border border-dashed border-purple-300/40 rotate-1 flex items-center justify-center text-[9px] font-bold text-purple-700 tracking-wider shadow-xs backdrop-blur-xs select-none">
              🌸 WITH LOVE 🌸
            </div>

            {/* Elegant Close Button inside letter card */}
            {isOpen && (
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-purple-100/80 hover:bg-purple-200 text-purple-800 flex items-center justify-center transition-all border border-purple-200/50 cursor-pointer shadow-xs z-50 text-xs font-bold"
                title="Close letter"
              >
                ✕
              </button>
            )}

            {/* Scrollable Letter Content */}
            <div className="flex-1 overflow-y-auto no-scrollbar pt-6 text-left font-serif text-purple-950 select-text">
              <p className="text-base font-extrabold text-purple-900 border-b border-purple-200/30 pb-1.5 flex items-center gap-1.5 mb-4">
                <span>Happy birthday my baby, 💜</span>
              </p>
              
              <p className="text-sm leading-relaxed font-semibold mb-4 text-purple-900/90">
                I know things were not easy the past couple of months, and I couldn't spend a lot of time with you.
              </p>
              
              <p className="text-sm leading-relaxed font-semibold mb-4 text-purple-900/90">
                But let me tell you something, you are never alone. Even if sometimes you think you are, you are not.
              </p>
              
              <p className="text-sm leading-relaxed font-semibold mb-4 text-purple-900/90">
                You are surrounded by a lot of persons who love you. Including me.
              </p>
              
              <p className="text-sm leading-relaxed font-bold mb-4 text-rose-600">
                And i love you sooooo much. ❤️
              </p>
              
              <p className="text-sm leading-relaxed font-semibold mb-4 text-purple-900/90 italic">
                Fun fact : I actually never bothered to look for another Best friend after I met you.
              </p>
              
              <p className="text-sm leading-relaxed font-bold mb-4 text-purple-950">
                You are the best thing happened in my life.
              </p>
              
              <p className="text-sm leading-relaxed font-bold mb-6 text-purple-900">
                Again happy birthday my love.. 💜
              </p>
              
              <div className="text-right font-serif text-purple-900 pt-3 border-t border-purple-200/20">
                <p className="text-xs font-semibold text-purple-700/60 uppercase tracking-widest mb-1">With lots of Love and kisses,</p>
                <p className="font-serif font-extrabold text-lg text-purple-950">Aghila</p>
              </div>
            </div>
            
            {/* Soft decorative flower at letter bottom */}
            <div className="absolute bottom-2 left-3 text-sm animate-bounce">✿</div>
          </div>

          {/* Envelope Back Body (moves back and fades out when open) */}
          <div className={`absolute bottom-0 w-full h-[180px] bg-gradient-to-tr from-purple-300 to-purple-200 rounded-b-3xl border-x border-b border-white/60 shadow-xl transition-all duration-1000 ease-in-out ${
            isOpen ? "opacity-0 scale-75 pointer-events-none z-0 translate-y-12" : "opacity-100 scale-100 z-20"
          }`}>
            {/* Inner liner shading to give depth */}
            <div className="absolute inset-0 bg-radial from-transparent to-purple-950/5 opacity-20" />
            
            {/* Cute flower sticker on bottom left */}
            <div className="absolute bottom-3 left-4 text-purple-600 text-lg animate-float-medium">🌸</div>
          </div>

          {/* Envelope Triangle Flap (Open vs Closed - fades and moves back when open) */}
          <div 
            className={`absolute top-[120px] w-full h-0 border-l-[145px] border-l-transparent border-r-[145px] border-r-transparent transition-all duration-1000 ease-in-out origin-top ${
              isOpen 
                ? "border-b-[100px] border-b-purple-100/50 -translate-y-[100px] opacity-0 scale-75 pointer-events-none z-0 [transform:rotateX(180deg)]" 
                : "border-t-[100px] border-t-purple-200/90 z-20 translate-y-0 opacity-100 scale-100"
            }`}
          />

          {/* Heart Stamp Seal on top of closed envelope (fades when open) */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`absolute top-[185px] w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md border border-purple-100 transition-all duration-1000 ease-in-out ${
              isOpen ? "opacity-0 scale-75 pointer-events-none z-0 translate-y-12" : "z-30 translate-y-0 animate-[pulse_2s_infinite]"
            }`}
            title={isOpen ? "Close envelope" : "Open envelope"}
          >
            <Heart className="w-6 h-6 text-purple-600 fill-purple-400" />
          </button>

          {/* Floating indicator text */}
          {!isOpen && (
            <div className="absolute top-[242px] z-30 text-[10px] font-bold text-purple-800/80 animate-bounce bg-white/70 px-2.5 py-1 rounded-full border border-purple-100 shadow-xs pointer-events-none select-none">
              Tap Heart to Open 💌
            </div>
          )}

        </div>

      </div>

      {/* Decorative scrap tape notes */}
      <div className="h-10 flex items-center justify-center z-30 select-none">
        {isOpen && (
          <p className="text-[11px] font-semibold text-purple-900/60 italic bg-white/50 px-4 py-1.5 rounded-full border border-purple-100 shadow-xs animate-fade-in">
            Scroll inside the letter to read more... ✨
          </p>
        )}
      </div>

      {/* Action Navigation Bar */}
      <div className="space-y-4 z-30 select-none shrink-0 flex flex-col items-center">
        
        {/* Toggle open or navigate */}
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="w-full max-w-xs py-3 rounded-xl bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] text-white font-bold tracking-wider text-sm hover:brightness-105 cursor-pointer shadow-[0_0_15px_rgba(156,123,255,0.35)] active:scale-98 transition-all flex items-center justify-center gap-1.5"
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>Open Letter</span>
          </button>
        ) : (
          <button
            onClick={onContinue}
            className="w-full max-w-xs py-3 rounded-xl bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] text-white font-bold tracking-wider text-sm hover:brightness-105 cursor-pointer shadow-[0_0_15px_rgba(156,123,255,0.35)] active:scale-98 transition-all flex items-center justify-center gap-1.5 animate-bounce-horizontal"
          >
            <span>Next ❤️</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        )}
      </div>

    </div>
  );
}
