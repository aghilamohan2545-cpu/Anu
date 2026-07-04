import React, { useState, useEffect, useRef, MouseEvent } from "react";
import { Sparkles as SparklesIcon, Heart, Star, Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, ArrowRight, Volume2, Music, Camera } from "lucide-react";
import Sparkles from "./Sparkles";

interface SongScreenProps {
  onContinue: () => void;
}

export default function SongScreen({ onContinue }: SongScreenProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(12); // start at 12 seconds
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeated, setIsRepeated] = useState(true);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [showSpotifyNotification, setShowSpotifyNotification] = useState(false);
  const progressIntervalRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const duration = 288; // 4:48 in seconds for Maula Mere Maula

  // Load photo from localStorage
  useEffect(() => {
    let savedImage = localStorage.getItem("music_album_custom_png");
    if (!savedImage) {
      // Duplicate from birthday page image if it exists to preserve current setup as default
      const birthdayImage = localStorage.getItem("birthday_custom_png");
      if (birthdayImage) {
        savedImage = birthdayImage;
        localStorage.setItem("music_album_custom_png", birthdayImage);
      }
    }
    if (savedImage) {
      setUploadedImage(savedImage);
    }
  }, []);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUploadedImage(base64String);
        localStorage.setItem("music_album_custom_png", base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  // Handle playing simulation
  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= duration) {
            if (isRepeated) {
              return 0; // restart
            } else {
              setIsPlaying(false);
              return duration;
            }
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [isPlaying, isRepeated]);

  const togglePlay = () => {
    const nextPlaying = !isPlaying;
    setIsPlaying(nextPlaying);
    
    if (nextPlaying) {
      setShowSpotifyNotification(true);
      setTimeout(() => {
        setShowSpotifyNotification(false);
      }, 4000);
    }
    
    // Deep-link to Spotify or Web Player
    window.open("https://open.spotify.com/track/4CGBTtlrjZj7ydpV52cgB4?si=ccbd06c29add4d32", "_blank");
  };

  const handleProgressBarClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const clickRatio = Math.max(0, Math.min(1, clickX / width));
    setProgress(Math.floor(clickRatio * duration));
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between px-6 py-8 z-20 overflow-hidden bg-gradient-to-b from-[#EAD8FF] via-[#DCC8FF] to-[#CBA7FF] select-none">
      
      {/* Floating Sparkles background */}
      <Sparkles intensity="magical" />

      {/* Spotify Connection Toast Notification */}
      {showSpotifyNotification && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-xs bg-black/85 backdrop-blur-md text-white py-3 px-4 rounded-2xl shadow-xl border border-white/10 text-xs flex items-center gap-2.5 animate-bounce-horizontal justify-center">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
          <p className="font-semibold text-[11px] leading-tight text-center">
            Playing "Maula Mere Maula" on Spotify 🎵
          </p>
        </div>
      )}

      {/* Header section */}
      <div className="text-center space-y-2 select-none z-30 mt-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-purple-950 tracking-tight leading-snug pt-2 px-4 drop-shadow-[0_2px_10px_rgba(156,123,255,0.3)]">
          One Song That Reminds Me of You 💜
        </h1>
      </div>

      {/* Spotify style album visual container */}
      <div className="my-auto z-20 flex flex-col items-center justify-center space-y-6">
        
        {/* Album Art with Glassmorphic frame */}
        <div className="relative group select-none">
          {/* Outer floating shadow and decorative elements */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] rounded-[36px] opacity-40 blur-xl group-hover:opacity-60 transition duration-1000 animate-pulse-slow" />
          
          <div className="relative w-64 h-64 bg-white/75 backdrop-blur-md p-4 rounded-[32px] border border-white/80 shadow-[0_20px_50px_rgba(139,92,246,0.18)] flex flex-col justify-between">
            
            {/* Inner Art Frame with photo or lovely illustration placeholder */}
            <div 
              onClick={handleImageClick}
              className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-tr from-[#DCC8FF] via-[#9C7BFF] to-[#CBA7FF] flex items-center justify-center border border-purple-200/60 shadow-[0_0_20px_rgba(156,123,255,0.45)] cursor-pointer group/art"
              title="Click to change photo"
            >
              <img
                src={uploadedImage || "https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&w=600&q=80"}
                alt="Us Together"
                className="w-full h-full object-cover rounded-2xl transition-all duration-500 group-hover/art:scale-103"
                referrerPolicy="no-referrer"
              />

              {/* Upload Overlay on Hover / Active */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/art:opacity-100 transition-opacity flex flex-col items-center justify-center text-white space-y-1">
                <Camera className="w-6 h-6 drop-shadow-md animate-pulse" />
                <span className="text-[10px] font-bold tracking-wider uppercase drop-shadow-md">Change Photo</span>
              </div>

              {/* Invisible file input */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />

              {/* Glowing Ambient sparkles */}
              <div className="absolute top-3 left-3 text-white/80 text-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">✦</div>
              <div className="absolute bottom-3 right-3 text-white/80 text-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">✦</div>
            </div>

            {/* Song title and artist credits inside polaroid sleeve */}
            <div className="text-center pt-2">
              <p className="font-serif italic font-extrabold text-purple-950 text-sm leading-tight">
                Maula Mere Maula Mere
              </p>
              <p className="text-[10px] font-bold text-purple-600 tracking-wider uppercase mt-1">
                Roop Kumar Rathod
              </p>
            </div>

          </div>
        </div>

        {/* Captions below art */}
        <div className="text-center space-y-1.5 px-4 select-none">
          <p className="text-xs font-semibold text-purple-700/60 italic">
            Close your eyes and listen. 💜
          </p>
        </div>

        {/* Player Controls Container */}
        <div className="w-full max-w-[310px] bg-white/45 backdrop-blur-md border border-white/60 p-5 rounded-3xl shadow-sm space-y-4">
          
          {/* Spotify Connection Status Pill */}
          <div className="flex items-center justify-center gap-1.5 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-800 font-bold tracking-wider uppercase select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Spotify Connected</span>
          </div>

          {/* Progress Timeline Slider */}
          <div className="space-y-1">
            <div 
              onClick={handleProgressBarClick}
              className="h-2 w-full bg-purple-200/50 rounded-full overflow-hidden cursor-pointer relative"
            >
              <div 
                className="h-full bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] rounded-full transition-all duration-300"
                style={{ width: `${(progress / duration) * 100}%` }}
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border border-purple-400 rounded-full shadow-md transition-all duration-300"
                style={{ left: `calc(${(progress / duration) * 100}% - 7px)` }}
              />
            </div>

            {/* Timers */}
            <div className="flex justify-between items-center text-[10px] font-bold text-purple-950/60 select-none">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Spotify-style Playback controls */}
          <div className="flex justify-between items-center px-2 select-none">
            {/* Shuffle button */}
            <button
              onClick={() => setIsShuffled(!isShuffled)}
              className={`p-1.5 rounded-lg transition ${
                isShuffled ? "text-purple-700 scale-105" : "text-purple-950/60 hover:text-purple-950"
              }`}
            >
              <Shuffle className="w-4 h-4" />
            </button>

            {/* Back button */}
            <button
              onClick={() => setProgress(0)}
              className="p-1.5 rounded-lg text-purple-950/80 hover:text-purple-950 transition active:scale-90"
            >
              <SkipBack className="w-5 h-5 fill-purple-950/20" />
            </button>

            {/* Circular Glowing Play Button */}
            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-[#4F2D8A] to-[#9C7BFF] text-white flex items-center justify-center shadow-md hover:brightness-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(156,123,255,0.4)]"
              title="Open and Play in Spotify 🎵"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white fill-white" />
              ) : (
                <Play className="w-6 h-6 text-white fill-white translate-x-[1px]" />
              )}
            </button>

            {/* Forward button */}
            <button
              onClick={() => setProgress(Math.min(duration, progress + 15))}
              className="p-1.5 rounded-lg text-purple-950/80 hover:text-purple-950 transition active:scale-90"
              title="Forward 15s"
            >
              <SkipForward className="w-5 h-5 fill-purple-950/20" />
            </button>

            {/* Repeat button */}
            <button
              onClick={() => setIsRepeated(!isRepeated)}
              className={`p-1.5 rounded-lg transition ${
                isRepeated ? "text-purple-700 scale-105" : "text-purple-950/60 hover:text-purple-950"
              }`}
            >
              <Repeat className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Proceed to Unlocked Surprise */}
      <div className="w-full space-y-3 z-20 flex flex-col items-center select-none">
        <button
          onClick={onContinue}
          className="w-full max-w-xs py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#4F2D8A] via-[#7B4DFF] to-[#9C7BFF] text-white font-bold text-sm tracking-wider hover:brightness-105 cursor-pointer shadow-[0_0_15px_rgba(156,123,255,0.35)] active:scale-98 transition-all flex items-center justify-center gap-1.5"
        >
          <span>Continue 💜</span>
          <ArrowRight className="w-3.5 h-3.5 text-white animate-bounce-horizontal" />
        </button>

        {/* Floating audio visualization feedback */}
        {isPlaying && (
          <div className="flex justify-center gap-1 items-end h-6 w-full mt-2">
            <span className="w-1 h-3 bg-purple-600 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
            <span className="w-1 h-5 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.3s" }} />
            <span className="w-1 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
            <span className="w-1 h-6 bg-indigo-500 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
            <span className="w-1 h-1 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: "0.1s" }} />
            <span className="w-1 h-4 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: "0.5s" }} />
            <span className="w-1 h-2.5 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
          </div>
        )}
      </div>

    </div>
  );
}
