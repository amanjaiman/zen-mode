import { useState } from "react";
import { useYouTube } from "../hooks/useYouTube";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Search,
  Link,
} from "lucide-react";

interface YouTubePlayerProps {
  isDark: boolean;
}

export function YouTubePlayer({ isDark }: YouTubePlayerProps) {
  const {
    url,
    isPlaying,
    isReady,
    isPlaylist,
    volume,
    currentTime,
    duration,
    playerContainerRef,
    play,
    pause,
    updateUrl,
    loadVideo,
    nextTrack,
    previousTrack,
    changeVolume,
    formatTime,
  } = useYouTube();

  const [urlInput, setUrlInput] = useState(url);

  const handleLoad = () => {
    if (urlInput.trim()) {
      updateUrl(urlInput.trim());
    }
  };

  const handleLoadExisting = () => {
    if (url) {
      loadVideo(url);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 flex flex-col justify-center">
        {/* URL Input */}
        <div className="relative mb-6">
          <div
            className={`absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${
              isDark ? "text-white/30" : "text-slate-400"
            }`}
          >
            <Link size={14} />
          </div>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLoad()}
            placeholder="Paste YouTube URL"
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-sm bg-transparent border focus:outline-none transition-all duration-300 ${
              isDark
                ? "border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:bg-white/5"
                : "border-black/10 text-slate-800 placeholder-slate-400 focus:border-black/20 focus:bg-black/5"
            }`}
          />
        </div>

        {url ? (
          <>
            <div className="flex flex-col items-center mb-6">
              {/* Progress Bar */}
              <div className="w-full h-1 bg-gray-200/20 rounded-full mb-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isDark ? "bg-white" : "bg-slate-900"
                  }`}
                  style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                />
              </div>
              <div
                className={`flex justify-between w-full text-[10px] font-medium tracking-wider ${
                  isDark ? "text-white/40" : "text-slate-400"
                }`}
              >
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6 mb-8">
              {isPlaylist && (
                <button
                  onClick={previousTrack}
                  className={`p-2 rounded-full transition-colors ${
                    isDark
                      ? "hover:bg-white/10 text-white/70"
                      : "hover:bg-black/5 text-slate-600"
                  }`}
                >
                  <SkipBack size={20} />
                </button>
              )}

              <button
                onClick={
                  isPlaying ? pause : isReady ? play : handleLoadExisting
                }
                className={`p-4 rounded-full transition-all duration-300 hover:scale-105 shadow-lg ${
                  isDark
                    ? "bg-white text-slate-900 hover:bg-slate-200"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {isPlaying ? (
                  <Pause size={24} fill="currentColor" />
                ) : (
                  <Play size={24} fill="currentColor" />
                )}
              </button>

              {isPlaylist && (
                <button
                  onClick={nextTrack}
                  className={`p-2 rounded-full transition-colors ${
                    isDark
                      ? "hover:bg-white/10 text-white/70"
                      : "hover:bg-black/5 text-slate-600"
                  }`}
                >
                  <SkipForward size={20} />
                </button>
              )}
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3 px-4">
              <Volume2
                size={14}
                className={isDark ? "text-white/40" : "text-slate-400"}
              />
              <div className="flex-1 h-1 bg-gray-200/20 rounded-full relative group">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => changeVolume(parseInt(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div
                  className={`h-full rounded-full transition-all duration-100 ${
                    isDark
                      ? "bg-white/50 group-hover:bg-white/80"
                      : "bg-slate-500/50 group-hover:bg-slate-700/80"
                  }`}
                  style={{ width: `${volume}%` }}
                />
              </div>
            </div>
          </>
        ) : (
          <div
            className={`text-center text-sm ${
              isDark ? "text-white/30" : "text-slate-400"
            }`}
          >
            No video loaded
          </div>
        )}
      </div>

      {/* Hidden Player */}
      <div ref={playerContainerRef} className="hidden" />
    </div>
  );
}
