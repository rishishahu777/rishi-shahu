import { useEffect, useRef, useState } from 'react';

const YOUTUBE_VIDEO_ID = 'VJxppgsHjF8';

export interface MusicPlayerControls {
  toggle: () => void;
  seekTo: (seconds: number) => void;
  setMuted: (muted: boolean) => void;
  setLoop: (loop: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  playVideo: (videoId: string) => void;
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  destroy: () => void;
  getPlayerState: () => number;
  getCurrentTime: () => number;
  getDuration: () => number;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: () => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YouTubePlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<void> | null = null;

function loadYouTubeIframeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiLoadPromise) return apiLoadPromise;

  apiLoadPromise = new Promise<void>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve();
    };

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  });

  return apiLoadPromise;
}

interface FloatingMusicPlayerProps {
  videoId?: string;
  onPlayingChange?: (playing: boolean) => void;
  onTrackEnded?: () => void;
  timeGetterRef?: React.MutableRefObject<(() => number) | null>;
  toggleRef?: React.MutableRefObject<(() => void) | null>;
  controlsRef?: React.MutableRefObject<MusicPlayerControls | null>;
}

export function FloatingMusicPlayer({
  videoId = YOUTUBE_VIDEO_ID,
  onPlayingChange,
  onTrackEnded,
  timeGetterRef,
  toggleRef,
  controlsRef,
}: FloatingMusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const pendingPlayRef = useRef(false);
  const currentVideoIdRef = useRef(videoId);
  const onTrackEndedRef = useRef(onTrackEnded);
  const isPlayingRef = useRef(false);
  const loopEnabledRef = useRef(true);
  const mutedRef = useRef(false);

  useEffect(() => {
    currentVideoIdRef.current = videoId;
  }, [videoId]);

  useEffect(() => {
    onTrackEndedRef.current = onTrackEnded;
  }, [onTrackEnded]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    onPlayingChange?.(isPlaying);
  }, [isPlaying, onPlayingChange]);

  useEffect(() => {
    if (!timeGetterRef) return;
    timeGetterRef.current = () => {
      try {
        return playerRef.current?.getCurrentTime?.() ?? 0;
      } catch {
        return 0;
      }
    };
    return () => {
      timeGetterRef.current = null;
    };
  }, [timeGetterRef]);

  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore teardown errors
      }
      playerRef.current = null;
    };
  }, []);

  const ensurePlayerAndPlay = async (targetVideoId?: string) => {
    const vid = targetVideoId ?? currentVideoIdRef.current;
    currentVideoIdRef.current = vid;
    pendingPlayRef.current = true;

    if (!playerRef.current) {
      await loadYouTubeIframeAPI();
      if (!playerHostRef.current || !window.YT?.Player) {
        return;
      }

      if (!playerRef.current) {
        playerRef.current = new window.YT.Player(playerHostRef.current, {
          height: 1,
          width: 1,
          videoId: currentVideoIdRef.current,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            origin: window.location.origin,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: () => {
              if (mutedRef.current) {
                try {
                  playerRef.current?.mute();
                } catch {
                  // Ignore mute error
                }
              }
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                try {
                  playerRef.current?.loadVideoById(currentVideoIdRef.current);
                } catch {
                  try {
                    playerRef.current?.playVideo();
                  } catch {
                    // Ignore playback error
                  }
                }
              }
            },
            onStateChange: (event) => {
              const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
              const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
              const endedState = window.YT?.PlayerState?.ENDED ?? 0;

              if (event.data === playingState) {
                setIsPlaying(true);
              } else if (event.data === endedState) {
                if (onTrackEndedRef.current) {
                  onTrackEndedRef.current();
                } else if (loopEnabledRef.current) {
                  try {
                    playerRef.current?.seekTo(0, true);
                    playerRef.current?.playVideo();
                  } catch {
                    setIsPlaying(false);
                  }
                } else {
                  setIsPlaying(false);
                }
              } else if (event.data === pausedState) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              setIsPlaying(false);
            },
          },
        });
        return;
      }
    }

    try {
      if (targetVideoId) {
        playerRef.current.loadVideoById(targetVideoId);
      } else {
        playerRef.current.playVideo();
      }
    } catch {
      setIsPlaying(false);
    }
  };

  const handleToggle = () => {
    if (isPlaying) {
      pendingPlayRef.current = false;
      try {
        playerRef.current?.pauseVideo();
      } catch {
        // Ignore pause errors
      }
      setIsPlaying(false);
      return;
    }

    ensurePlayerAndPlay();
  };

  useEffect(() => {
    if (toggleRef) {
      toggleRef.current = handleToggle;
    }
    if (controlsRef) {
      controlsRef.current = {
        toggle: handleToggle,
        seekTo: (seconds: number) => {
          try {
            playerRef.current?.seekTo(Math.max(0, seconds), true);
          } catch {
            // Ignore seek errors before player ready
          }
        },
        setMuted: (muted: boolean) => {
          mutedRef.current = muted;
          try {
            if (muted) {
              playerRef.current?.mute();
            } else {
              playerRef.current?.unMute();
            }
          } catch {
            // Ignore mute errors before player ready
          }
        },
        setLoop: (loop: boolean) => {
          loopEnabledRef.current = loop;
        },
        getCurrentTime: () => {
          try {
            return playerRef.current?.getCurrentTime?.() ?? 0;
          } catch {
            return 0;
          }
        },
        getDuration: () => {
          try {
            return playerRef.current?.getDuration?.() ?? 0;
          } catch {
            return 0;
          }
        },
        playVideo: (nextVideoId: string) => {
          ensurePlayerAndPlay(nextVideoId);
        },
      };
    }
    return () => {
      if (toggleRef) toggleRef.current = null;
      if (controlsRef) controlsRef.current = null;
    };
  });

  return (
    <div
      className="pointer-events-none fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden opacity-0"
      aria-hidden="true"
    >
      <div ref={playerHostRef} />
    </div>
  );
}
