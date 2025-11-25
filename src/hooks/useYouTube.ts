import { useState, useEffect, useRef } from "react";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  loadPlaylist: (options: { list: string; listType: string }) => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  nextVideo: () => void;
  previousVideo: () => void;
}

interface YTPlayerOptions {
  height: string;
  width: string;
  videoId?: string;
  playerVars: Record<string, string | number>;
  events: {
    onReady: (event: { target: YTPlayer }) => void;
    onStateChange: (event: { data: number }) => void;
  };
}

interface YTConstructor {
  Player: new (element: HTMLElement, options: YTPlayerOptions) => YTPlayer;
  PlayerState: {
    PLAYING: number;
  };
}

declare global {
  interface Window {
    YT: YTConstructor;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function useYouTube() {
  const [url, setUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isPlaylist, setIsPlaylist] = useState(false);
  const [volume, setVolume] = useState(50);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const playerRef = useRef<YTPlayer | null>(null);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const timeUpdateIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const storedUrl = localStorage.getItem("zen_youtube_url");
    if (storedUrl) {
      setUrl(storedUrl);
    }

    const storedVolume = localStorage.getItem("zen_youtube_volume");
    if (storedVolume) {
      setVolume(parseInt(storedVolume));
    }

    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }

    window.onYouTubeIframeAPIReady = () => {
      setIsReady(true);
    };

    if (window.YT && window.YT.Player) {
      setIsReady(true);
    }

    return () => {
      if (timeUpdateIntervalRef.current) {
        clearInterval(timeUpdateIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("zen_youtube_url", url);
  }, [url]);

  useEffect(() => {
    localStorage.setItem("zen_youtube_volume", volume.toString());
    if (playerRef.current && playerRef.current.setVolume) {
      playerRef.current.setVolume(volume);
    }
  }, [volume]);

  const extractVideoId = (url: string): string | null => {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
      /youtube\.com\/embed\/([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  };

  const extractPlaylistId = (url: string): string | null => {
    const match = url.match(/[?&]list=([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  const startTimeUpdate = () => {
    if (timeUpdateIntervalRef.current) {
      clearInterval(timeUpdateIntervalRef.current);
    }
    timeUpdateIntervalRef.current = window.setInterval(() => {
      if (playerRef.current && playerRef.current.getCurrentTime) {
        setCurrentTime(playerRef.current.getCurrentTime());
      }
      if (playerRef.current && playerRef.current.getDuration) {
        setDuration(playerRef.current.getDuration());
      }
    }, 1000);
  };

  const stopTimeUpdate = () => {
    if (timeUpdateIntervalRef.current) {
      clearInterval(timeUpdateIntervalRef.current);
      timeUpdateIntervalRef.current = null;
    }
  };

  const loadVideo = (videoUrl: string) => {
    if (!isReady || !playerContainerRef.current) return;

    const videoId = extractVideoId(videoUrl);
    const playlistId = extractPlaylistId(videoUrl);

    if (!videoId && !playlistId) return;

    setIsPlaylist(!!playlistId);

    if (playerRef.current) {
      if (playlistId) {
        playerRef.current.loadPlaylist({
          list: playlistId,
          listType: "playlist",
        });
      } else if (videoId) {
        playerRef.current.loadVideoById(videoId);
      }
    } else {
      const playerVars: Record<string, string | number> = {
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
      };

      if (playlistId) {
        playerVars.list = playlistId;
        playerVars.listType = "playlist";
      }

      const playerOptions: YTPlayerOptions = {
        height: "0",
        width: "0",
        playerVars,
        events: {
          onReady: (event: { target: YTPlayer }) => {
            console.log("Player ready");
            event.target.setVolume(volume);
          },
          onStateChange: (event: { data: number }) => {
            const isCurrentlyPlaying =
              event.data === window.YT.PlayerState.PLAYING;
            setIsPlaying(isCurrentlyPlaying);

            if (isCurrentlyPlaying) {
              startTimeUpdate();
            } else {
              stopTimeUpdate();
            }
          },
        },
      };

      // Only add videoId if we have one (not required for playlists)
      if (videoId) {
        playerOptions.videoId = videoId;
      }

      playerRef.current = new window.YT.Player(
        playerContainerRef.current,
        playerOptions
      );
    }
  };

  const play = () => {
    if (playerRef.current && playerRef.current.playVideo) {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (playerRef.current && playerRef.current.pauseVideo) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    }
  };

  const updateUrl = (newUrl: string) => {
    setUrl(newUrl);
    if (newUrl) {
      loadVideo(newUrl);
    }
  };

  const nextTrack = () => {
    if (playerRef.current && playerRef.current.nextVideo) {
      playerRef.current.nextVideo();
    }
  };

  const previousTrack = () => {
    if (playerRef.current && playerRef.current.previousVideo) {
      playerRef.current.previousVideo();
    }
  };

  const changeVolume = (newVolume: number) => {
    setVolume(newVolume);
  };

  const formatTime = (seconds: number): string => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return {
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
  };
}
