import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function WhoWeAreVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative select-none">
      {/* Subtle Ambient Backlight Glow */}
      <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-brand/10 blur-2xl -z-10" />

      {/* Main Video Box with Clean, Crisp Border & Refined Shadow */}
      <div className="group relative overflow-hidden rounded-3xl border border-line/90 bg-neutral-950 shadow-[0_20px_45px_-12px_rgba(16,34,8,0.14)] ring-1 ring-black/5">
        <video
          ref={videoRef}
          src="/dhanam house.mp4"
          poster="/about-villa.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.01] lg:aspect-[4/5] cursor-pointer"
          onClick={togglePlay}
        >
          <source src="/dhanam house.mp4" type="video/mp4" />
          <source src="/whoweare.mp4" type="video/mp4" />
        </video>

        {/* Subtle Edge Vignette */}
        <div
          onClick={togglePlay}
          className="pointer-events-auto absolute inset-0 cursor-pointer bg-gradient-to-t from-black/40 via-transparent to-black/20"
        />

        {/* Play State Center Indicator (Appears when paused) */}
        {!isPlaying && (
          <div
            onClick={togglePlay}
            className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer bg-black/20 backdrop-blur-[1px]"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white backdrop-blur-md shadow-xl transition-transform hover:scale-110 active:scale-95">
              <Play className="h-7 w-7 fill-white ml-1" />
            </div>
          </div>
        )}

        {/* Minimalist Quick Controls: Sound & Play Toggle */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          {/* Mute / Unmute Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            title={isMuted ? "Click to Unmute" : "Click to Mute"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-brand hover:bg-brand hover:text-deep active:scale-95 shadow-md cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
          </button>

          {/* Play / Pause Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            title={isPlaying ? "Pause video" : "Play video"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-brand hover:bg-brand hover:text-deep active:scale-95 shadow-md cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current ml-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
