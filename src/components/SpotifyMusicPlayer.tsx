import React, { useState, useEffect, useRef } from 'react';
import { Music, Disc3, X, ExternalLink, ChevronUp, ChevronDown, Sparkles, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { soundEffects } from '../utils/audio';

const SPOTIFY_TRACK_URL = 'https://open.spotify.com/track/2nMeu6UenVvwUktBCpLMK9';
const YOUTUBE_VIDEO_ID = 'o_1aF54DO60'; // Lana Del Rey - Young and Beautiful Official Audio

interface SpotifyMusicPlayerProps {
  isLockScreen?: boolean;
  position?: 'top-left' | 'bottom-right';
}

export const SpotifyMusicPlayer: React.FC<SpotifyMusicPlayerProps> = ({ 
  isLockScreen = false,
  position = 'top-left'
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Auto-play trigger on initial user touch/click/movement anywhere on window
  useEffect(() => {
    const handleFirstGesture = () => {
      setIsPlaying(true);
      // Send postMessage to YouTube iframe to ensure playback begins
      if (iframeRef.current && iframeRef.current.contentWindow) {
        try {
          iframeRef.current.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        } catch {
          // Ignore cross-origin error
        }
      }
    };

    window.addEventListener('click', handleFirstGesture, { once: true });
    window.addEventListener('touchstart', handleFirstGesture, { once: true });
    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const togglePlay = () => {
    soundEffects.playAntiqueChime(520);
    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        const command = nextState ? 'playVideo' : 'pauseVideo';
        iframeRef.current.contentWindow.postMessage(`{"event":"command","func":"${command}","args":""}`, '*');
      } catch {
        // Ignore
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEffects.playPageTurn();
    const nextMute = !isMuted;
    setIsMuted(nextMute);

    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        const command = nextMute ? 'mute' : 'unMute';
        iframeRef.current.contentWindow.postMessage(`{"event":"command","func":"${command}","args":""}`, '*');
      } catch {
        // Ignore
      }
    }
  };

  const toggleOpen = () => {
    soundEffects.playAntiqueChime(600);
    setIsOpen(!isOpen);
  };

  const toggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEffects.playPageTurn();
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      {/* 1. HIDDEN BACKGROUND AUDIO ENGINE (Lana Del Rey - Young and Beautiful) */}
      <div className="hidden pointer-events-none opacity-0" aria-hidden="true">
        <iframe
          ref={iframeRef}
          title="Lana Del Rey Audio Stream"
          width="100"
          height="100"
          src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&enablejsapi=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media"
          loading="eager"
        />
      </div>

      {/* 2. REOPEN BUTTON (When closed) */}
      {!isOpen && (
        <button
          id="reopen-music-player-btn"
          onClick={toggleOpen}
          className={`fixed z-50 flex items-center gap-2 rounded-full border border-[#E9BBCD] bg-[#FFFCFA]/95 px-3 py-1.5 text-xs font-semibold text-[#76636E] shadow-[0_18px_50px_rgba(118,99,110,0.14)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-[#B995A7] hover:text-[#FFFCFA] hover:border-[#E2CFA9] ${
            position === 'top-left'
              ? 'top-4 left-4 sm:top-6 sm:left-6'
              : isLockScreen ? 'bottom-20 right-6' : 'bottom-6 right-6'
          }`}
          title="Mở máy phát nhạc Lana Del Rey"
        >
          <Disc3 className={`h-4 w-4 text-[#B995A7] ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
          <span className="font-cinzel tracking-wider text-[11px]">Lana Del Rey</span>
        </button>
      )}

      {/* 3. MAIN TOP-LEFT VICTORIAN MUSIC CARD */}
      {isOpen && (
        <div
          className={`fixed z-50 transition-all duration-300 ${
            position === 'top-left'
              ? 'top-3 left-3 sm:top-4 sm:left-5 max-w-[315px] sm:max-w-[335px] w-[calc(100%-1.5rem)]'
              : isLockScreen
                ? 'bottom-20 right-4 sm:right-6 max-w-[340px] w-[calc(100%-2rem)]'
                : 'bottom-6 right-4 sm:right-6 max-w-[360px] w-[calc(100%-2rem)]'
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#E9BBCD] bg-[#FFFCFA]/95 shadow-[0_18px_50px_rgba(118,99,110,0.14)] backdrop-blur-md transition-all">
            
            {/* Header Bar */}
            <div 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-between border-b border-[#F4D1DE] px-3.5 py-2.5 bg-gradient-to-r from-[#FFFCFA] via-[#FFF8F3] to-[#FFFCFA] cursor-pointer select-none"
            >
              <div className="flex items-center gap-2.5">
                {/* Vinyl Disc Icon */}
                <div className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#B995A7] text-[#FFFCFA] shadow-sm">
                  <Disc3 className={`h-4 w-4 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
                  <Sparkles className="h-2.5 w-2.5 absolute -top-0.5 -right-0.5 text-[#E2CFA9]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-cinzel text-[11px] font-bold tracking-wider text-[#4D4449] block leading-tight">
                      LANA DEL REY
                    </span>
                    <span className={`flex h-2 w-2 rounded-full ${isPlaying ? 'bg-[#D8A7BB] animate-ping' : 'bg-[#AAA5CC]'}`} title={isPlaying ? "Đang phát nhạc" : "Tạm dừng"} />
                  </div>
                  <span className="text-[10px] text-[#76636E] font-serif italic block leading-none">
                    Young and Beautiful
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                {/* Play/Pause Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B995A7] text-[#FFFCFA] hover:bg-[#9D7E90] transition-colors shadow-sm cursor-pointer"
                  title={isPlaying ? "Tạm dừng nhạc" : "Phát nhạc"}
                >
                  {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 fill-current ml-0.5" />}
                </button>

                {/* Mute Button */}
                <button
                  onClick={toggleMute}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#76636E] hover:bg-[#FBE3EC] hover:text-[#4D4449] transition-colors cursor-pointer"
                  title={isMuted ? "Bật tiếng" : "Tắt tiếng"}
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5 text-[#76636E]" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>

                {/* Expand / Minimize */}
                <button
                  onClick={toggleExpand}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#76636E] hover:bg-[#FBE3EC] hover:text-[#4D4449] transition-colors cursor-pointer"
                  title={isExpanded ? "Thu gọn" : "Mở rộng"}
                >
                  {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                {/* Close */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOpen();
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#76636E] hover:bg-[#B995A7] hover:text-[#FFFCFA] transition-colors cursor-pointer"
                  title="Ẩn máy phát nhạc"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Expanded Body: Spotify Visual Card & Interactive Controls */}
            {isExpanded && (
              <div className="p-3 bg-[#FFFCFA]">
                {/* Audio visualizer bar & track info */}
                <div className="mb-2.5 flex items-center justify-between rounded-xl border border-[#E2CFA9] bg-gradient-to-r from-[#C4A1B2] via-[#AE899D] to-[#C4A1B2] p-2.5 text-[#FFFCFA] shadow-inner">
                  <div className="flex items-center gap-2.5">
                    {/* Album Art Icon */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFFCFA]/20 border border-[#E2CFA9] text-[#FFFCFA] shadow-sm">
                      <Music className={`h-5 w-5 ${isPlaying ? 'animate-bounce' : ''}`} />
                    </div>
                    <div>
                      <span className="block text-[12px] font-bold tracking-wide text-[#FFFCFA] font-cinzel">
                        Young and Beautiful
                      </span>
                      <span className="block text-[10px] text-[#FFF1F6] italic font-serif">
                        Lana Del Rey · Gatsby OST
                      </span>
                    </div>
                  </div>

                  {/* Playback status animated equalizer bars */}
                  <div className="flex items-end gap-0.5 h-4">
                    <span className={`w-1 bg-[#E2CFA9] rounded-full transition-all ${isPlaying ? 'h-4 animate-pulse' : 'h-1.5'}`} />
                    <span className={`w-1 bg-[#E2CFA9] rounded-full transition-all ${isPlaying ? 'h-2.5 animate-pulse delay-75' : 'h-1.5'}`} />
                    <span className={`w-1 bg-[#E2CFA9] rounded-full transition-all ${isPlaying ? 'h-3.5 animate-pulse delay-150' : 'h-1.5'}`} />
                    <span className={`w-1 bg-[#E2CFA9] rounded-full transition-all ${isPlaying ? 'h-2 animate-pulse delay-100' : 'h-1.5'}`} />
                  </div>
                </div>

                {/* Controls & Spotify Link */}
                <div className="flex items-center justify-between px-1 text-[10px]">
                  <span className="font-cinzel text-[#76636E] tracking-wider flex items-center gap-1">
                    <Volume2 className="h-3 w-3 text-[#B995A7] animate-pulse" />
                    TỰ ĐỘNG CHẠY NHẠC
                  </span>
                  <a
                    href={SPOTIFY_TRACK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[#76636E] font-semibold hover:text-[#B995A7] transition-colors font-cinzel text-[10px]"
                  >
                    Mở trên Spotify
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};
