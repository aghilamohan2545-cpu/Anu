import React, { useEffect, useState, useRef } from "react";
import { Sparkles as SparklesIcon, Heart, Star, ArrowRight, Sparkle, Upload, Image as ImageIcon, Trash2 } from "lucide-react";
import Sparkles from "./Sparkles";

interface CelebrationScreenProps {
  onContinue: () => void;
}

interface Balloon {
  id: number;
  x: number; // percentage horizontal
  size: number; // size scale
  delay: number; // animation delay in seconds
  speed: number; // float duration
  color: string; // Tailwind class background
  type: "classic" | "heart";
  popped?: boolean;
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

export default function CelebrationScreen({ onContinue }: CelebrationScreenProps) {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load persisted image from localStorage if it exists
  useEffect(() => {
    const savedImage = localStorage.getItem("birthday_custom_png");
    if (savedImage) {
      setUploadedImage(savedImage);
    }
  }, []);

  // Sound play helper for pop effect
  const playPopSound = () => {
    try {
      const popSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2019/2019-84.wav");
      popSound.volume = 0.35;
      popSound.play().catch(() => {});
    } catch (e) {}
  };

  const handleBalloonClick = (id: number) => {
    playPopSound();
    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );
  };

  // Handle file upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUploadedImage(base64String);
        localStorage.setItem("birthday_custom_png", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const removeUploadedImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedImage(null);
    localStorage.removeItem("birthday_custom_png");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Generate beautiful pastel balloons
  useEffect(() => {
    const balloonColors = [
      "from-[#9C7BFF]/95 to-[#C7B4FF]/85", // Lavender to Soft Lilac
      "from-[#C7B4FF]/95 to-white/90",    // Soft Lilac to White
      "from-[#4F2D8A]/85 to-[#9C7BFF]/85", // Deep Royal Purple to Lavender
      "from-[#9C7BFF]/90 to-white/95",    // Lavender with White glow
      "from-white/95 to-[#EAD8FF]/90",    // White with lavender glow
      "from-[#FFD6F4]/90 to-[#EAD8FF]/85", // Pastel purple and baby pink glow
    ];

    // Create 75 balloons with staggered delay
    const initialBalloons: Balloon[] = Array.from({ length: 75 }).map((_, i) => ({
      id: i,
      x: Math.random() * 90 + 5, // 5% to 95%
      size: Math.random() * 0.45 + 0.8, // 0.8 to 1.25
      delay: Math.random() * 12, // highly staggered entrance
      speed: Math.random() * 4 + 8, // float speed (8s to 12s)
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
      type: Math.random() > 0.5 ? "heart" : "classic",
    }));

    setBalloons(initialBalloons);

    // Initial confetti rain
    const colors = ["#d8b4fe", "#C7B4FF", "#9C7BFF", "#fbcfe8", "#ffffff", "#e9d5ff"];
    const initialConfetti: ConfettiPiece[] = Array.from({ length: 65 }).map((_, i) => ({
      id: i,
      x: Math.random() * 375,
      y: Math.random() * -300 - 50,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 2 + 1.8,
      speedX: (Math.random() - 0.5) * 1.8,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 3,
    }));
    setConfetti(initialConfetti);
  }, []);

  // Confetti falling loop
  useEffect(() => {
    if (confetti.length === 0) return;
    const interval = setInterval(() => {
      setConfetti((prev) =>
        prev.map((c) => {
          let newY = c.y + c.speedY;
          let newX = c.x + c.speedX + Math.sin(newY / 30) * 0.5;
          // Loop back to top if off-screen
          if (newY > 850) {
            newY = -50;
            newX = Math.random() * 375;
          }
          return {
            ...c,
            y: newY,
            x: newX,
            rotation: c.rotation + c.rotSpeed,
          };
        })
      );
    }, 20);

    return () => clearInterval(interval);
  }, [confetti]);

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-8 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF] select-none">
      
      {/* Sparkles particle system background */}
      <Sparkles intensity="magical" />

      {/* Confetti canvas/layer */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {confetti.map((c) => (
          <div
            key={c.id}
            className="absolute rounded-xs opacity-80"
            style={{
              top: `${c.y}px`,
              left: `${c.x}px`,
              width: `${c.size}px`,
              height: `${c.size * (Math.random() > 0.5 ? 1.5 : 1)}px`,
              backgroundColor: c.color,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      {/* Floating Balloons Layer (Animates upward, can be clicked/popped) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {balloons.map((b) => {
          if (b.popped) return null;
          return (
            <button
              key={b.id}
              onClick={() => handleBalloonClick(b.id)}
              className="absolute bottom-[-110px] flex flex-col items-center cursor-pointer select-none outline-none focus:outline-none focus:ring-0 active:scale-90 hover:brightness-110 active:brightness-95 transition-brightness duration-200"
              style={{
                left: `${b.x}%`,
                animation: `float-up ${b.speed}s linear infinite`,
                animationDelay: `${b.delay}s`,
                transform: `scale(${b.size})`,
              }}
              title="Click to Pop! 🎈"
            >
              {/* Balloon Body */}
              {b.type === "heart" ? (
                <div className={`relative w-12 h-11 bg-gradient-to-b ${b.color} rounded-full shadow-sm`}>
                  {/* Heart balloon curves */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${b.color} rounded-full`} style={{ transform: "translateX(-25%)" }} />
                  <div className={`absolute inset-0 bg-gradient-to-bl ${b.color} rounded-full`} style={{ transform: "translateX(25%)" }} />
                  {/* Heart sheen */}
                  <div className="absolute top-1 left-2 w-2 h-2 bg-white/20 rounded-full" />
                </div>
              ) : (
                <div className={`w-11 h-14 bg-gradient-to-b ${b.color} rounded-[50%_50%_50%_50%_/_40%_40%_60%_60%] shadow-xs relative`}>
                  {/* Highlight glare */}
                  <div className="absolute top-2 left-2.5 w-2.5 h-4 bg-white/30 rounded-full rotate-[25deg]" />
                </div>
              )}
              
              {/* Balloon knot */}
              <div className="w-1.5 h-1.5 bg-[#9C7BFF]/80 rotate-45 -mt-0.5" />
              
              {/* Balloon String (Wavy line using border) */}
              <div className="w-[1px] h-16 border-l border-dashed border-[#4F2D8A]/15" />
            </button>
          );
        })}
      </div>

      {/* Top Banner / Elegant Title with Lavender Glow */}
      <div className="text-center space-y-2 select-none z-20 mt-4 relative">
        <div className="relative inline-block px-12 py-4">
          {/* Subtle lavender glows behind title */}
          <div className="absolute inset-0 bg-[#9C7BFF]/25 blur-2xl rounded-full scale-125 animate-pulse" style={{ animationDuration: "3s" }} />
          <div className="absolute inset-2 bg-[#C7B4FF]/20 blur-xl rounded-full scale-110" />
          <div className="absolute inset-4 bg-white/35 blur-lg rounded-full" />
          
          {/* Sparkles left & right */}
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4F2D8A] animate-pulse text-2xl drop-shadow-[0_0_8px_rgba(156,123,255,0.7)]">✦</span>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9C7BFF] animate-pulse text-2xl drop-shadow-[0_0_8px_rgba(199,180,255,0.7)]" style={{ animationDelay: "1s" }}>✦</span>
          
          <h1 className="relative font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-wider bg-gradient-to-r from-[#4F2D8A] via-[#9C7BFF] to-[#4F2D8A] bg-clip-text text-transparent animate-text-shine animate-glow-shine py-1 select-none">
            Happy Birthday, Bae!! 💜
          </h1>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Custom image upload/display area (sitting directly on the background without card/frame container) */}
      <div className="my-auto z-20 flex flex-col items-center justify-center min-h-[300px] w-full max-w-[340px] mx-auto px-4 relative">
        
        {uploadedImage ? (
          /* Directly display the uploaded PNG with a float effect, subtle lavender glow, and custom floating controls */
          <div 
            className="relative flex flex-col items-center justify-center animate-float-medium w-full group transition-all duration-300"
            style={{ filter: "drop-shadow(0 0 25px rgba(156, 123, 255, 0.45)) drop-shadow(0 10px 20px rgba(79, 45, 138, 0.15))" }}
          >
            <img 
              src={uploadedImage} 
              alt="Bae Birthday Surprise" 
              className="max-w-full max-h-[290px] object-contain transition-transform duration-300 hover:scale-103"
            />
            
            {/* Quick action buttons appearing on hover/tap */}
            <div className="absolute -bottom-1 flex items-center gap-2.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
              <button
                onClick={triggerUpload}
                className="px-3 py-1.5 rounded-full bg-[#4F2D8A] text-white text-[11px] font-bold tracking-wider hover:bg-[#7B4DFF] shadow-md transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                Change PNG
              </button>
              <button
                onClick={removeUploadedImage}
                className="p-1.5 rounded-full bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-700 shadow-md transition-colors cursor-pointer"
                title="Remove image"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* Elegant placeholder styled beautifully as a transparent glowing shape so it's not a blocky white box */
          <button
            onClick={triggerUpload}
            className="w-full h-[260px] rounded-[36px] bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-dashed border-[#9C7BFF]/50 hover:border-[#9C7BFF] transition-all duration-300 flex flex-col items-center justify-center p-6 text-center shadow-[0_8px_32px_rgba(156,123,255,0.1)] group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#9C7BFF] to-[#4F2D8A] flex items-center justify-center shadow-[0_0_15px_rgba(156,123,255,0.4)] mb-4 group-hover:scale-110 transition-transform duration-300">
              <ImageIcon className="w-6 h-6 text-white" />
            </div>
            
            <p className="font-serif text-lg font-bold text-[#4F2D8A] tracking-wide mb-1 flex items-center gap-1">
              <span>Upload Custom PNG</span>
              <Sparkle className="w-3.5 h-3.5 text-[#9C7BFF] fill-purple-300 animate-pulse" />
            </p>
            
            <p className="text-[11px] text-[#4F2D8A]/70 font-semibold max-w-[190px] leading-relaxed">
              For the best magical look, choose a PNG image with a <span className="text-[#4F2D8A] underline">transparent background</span>!
            </p>

            <span className="mt-4 px-3.5 py-1.5 rounded-full bg-white/40 text-[10px] font-bold tracking-widest text-[#4F2D8A] shadow-xs group-hover:bg-white/60 transition-colors uppercase">
              Browse Image
            </span>
          </button>
        )}

        {/* Caption text below */}
      </div>

      {/* Lavender Rounded Continue Button */}
      <div className="w-full space-y-3 z-20 flex flex-col items-center">
        <button
          onClick={onContinue}
          className="w-full max-w-xs py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] text-white font-bold text-sm tracking-wider hover:brightness-105 cursor-pointer shadow-[0_0_15px_rgba(156,123,255,0.35)] active:scale-98 transition-all flex items-center justify-center gap-1.5"
        >
          <span>Continue</span>
          <ArrowRight className="w-3.5 h-3.5 text-white animate-bounce-horizontal" />
        </button>
      </div>

      {/* CSS Styles injection for custom animations */}
      <style>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.95);
            opacity: 0;
          }
          8% {
            opacity: 0.95;
          }
          92% {
            opacity: 0.95;
          }
          100% {
            transform: translateY(-920px) rotate(20deg) scale(1.05);
            opacity: 0;
          }
        }
        
        .animate-bounce-horizontal {
          animation: bounce-horiz 1.2s infinite;
        }

        @keyframes bounce-horiz {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(4px);
          }
        }

        @keyframes text-shine {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        .animate-text-shine {
          background-size: 200% auto;
          animation: text-shine 4s ease infinite;
        }

        @keyframes text-glow-pulse {
          0%, 100% {
            filter: drop-shadow(0 2px 8px rgba(156, 123, 255, 0.35)) drop-shadow(0 0 12px rgba(199, 180, 255, 0.2));
          }
          50% {
            filter: drop-shadow(0 2px 18px rgba(156, 123, 255, 0.65)) drop-shadow(0 0 25px rgba(199, 180, 255, 0.45));
          }
        }

        .animate-glow-shine {
          animation: text-glow-pulse 3.5s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}
