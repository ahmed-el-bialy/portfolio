import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Loader2, Play, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface YouTubeEmbedPlayerProps {
  videoId?: string;
  playlistId?: string;
  title: string;
  youtubeUrl?: string;
  autoplay?: boolean;
  className?: string;
}

const getPosterUrls = (videoId?: string): string[] => {
  if (!videoId) return [];
  const encoded = encodeURIComponent(videoId);
  return [
    `https://i.ytimg.com/vi/${encoded}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${encoded}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${encoded}/hqdefault.jpg`,
  ];
};

export const YouTubeEmbedPlayer: React.FC<YouTubeEmbedPlayerProps> = ({
  videoId,
  playlistId,
  title,
  youtubeUrl,
  autoplay = true,
  className = '',
}) => {
  const { lang, dir } = useLanguage();
  const [activated, setActivated] = useState(autoplay);
  const [ready, setReady] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [posterIndex, setPosterIndex] = useState(0);
  const settleTimerRef = useRef<number | null>(null);

  const posterCandidates = getPosterUrls(videoId);
  const activePosterUrl =
    posterIndex < posterCandidates.length ? posterCandidates[posterIndex] : null;

  useEffect(() => {
    setActivated(autoplay);
    setReady(false);
    setTimedOut(false);
    setPosterIndex(0);

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

    if (!autoplay) return;

    const slowTimer = window.setTimeout(() => {
      setTimedOut(true);
    }, 3000);

    return () => {
      window.clearTimeout(slowTimer);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
    };
  }, [videoId, playlistId, autoplay]);

  const handleActivate = () => {
    setActivated(true);
    setReady(false);
    setTimedOut(false);
    const slowTimer = window.setTimeout(() => {
      setTimedOut(true);
    }, 3000);
    settleTimerRef.current = slowTimer;
  };

  const handleIframeLoad = () => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      setReady(true);
    }, 120);
  };

  const advancePosterFallback = () => {
    setPosterIndex((prev) => prev + 1);
  };

  const isPlaylistOnly = Boolean(playlistId && !videoId);

  const embedSrc = isPlaylistOnly
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(
        playlistId!
      )}&autoplay=1&vq=hd1080&playsinline=1&rel=0&modestbranding=1`
    : playlistId && videoId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        videoId
      )}?list=${encodeURIComponent(playlistId)}&autoplay=1&vq=hd1080&playsinline=1&rel=0&modestbranding=1`
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        videoId || ''
      )}?autoplay=1&vq=hd1080&playsinline=1&rel=0&modestbranding=1`;

  const directWatchUrl =
    youtubeUrl && youtubeUrl.trim().length > 0
      ? youtubeUrl
      : playlistId && !videoId
      ? `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}`
      : `https://www.youtube.com/watch?v=${encodeURIComponent(videoId || '')}`;

  return (
    <div
      dir={dir}
      className={`relative w-full h-full bg-[#08090d] overflow-hidden select-none ${className}`}
    >
      {/* YouTube Embed Iframe — mounted only once activated (instant HD facade on first render) */}
      {activated && (
        <iframe
          key={embedSrc}
          src={embedSrc}
          title={title}
          onLoad={handleIframeLoad}
          className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 motion-reduce:transition-none ${
            ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

      {/* Crisp HD Poster Preview + Non-Blurred Status Overlay */}
      <div
        aria-hidden={ready}
        aria-busy={activated && !ready}
        className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-4 sm:p-6 transition-opacity duration-300 motion-reduce:transition-none ${
          ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {activePosterUrl ? (
          <img
            src={activePosterUrl}
            alt={`${title} preview`}
            referrerPolicy="no-referrer"
            onLoad={(e) => {
              // YouTube returns a 120x90 grey placeholder when maxresdefault does not exist
              if (e.currentTarget.naturalWidth <= 120 && posterIndex < posterCandidates.length - 1) {
                advancePosterFallback();
              }
            }}
            onError={advancePosterFallback}
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#0d1424] via-[#08090d] to-[#111827]"
          />
        )}

        {/* Balanced dark gradient scrim preserving crisp poster visibility while keeping controls readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/35"
        />

        {!activated ? (
          <button
            type="button"
            onClick={handleActivate}
            className="relative z-10 group flex flex-col items-center text-center gap-3 cursor-pointer"
          >
            <span className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-600/40 group-hover:scale-105 active:scale-95 transition-transform">
              <Play size={24} fill="currentColor" className="ms-0.5" />
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-bold text-white">
              {lang === 'ar' ? 'تشغيل العرض بجودة عالية' : 'Play HD Walkthrough'}
            </span>
          </button>
        ) : (
          <div className="relative z-10 flex flex-col items-center text-center gap-3 max-w-xs">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 shadow-xl text-white">
              <Loader2
                size={18}
                className="text-[#0284ff] animate-spin motion-reduce:animate-none shrink-0"
              />
              <span className="text-xs sm:text-sm font-bold">
                {isPlaylistOnly
                  ? lang === 'ar'
                    ? 'جاري تشغيل قائمة العرض...'
                    : 'Loading HD Playlist...'
                  : lang === 'ar'
                  ? 'جاري تشغيل الفيديو...'
                  : 'Loading HD Video...'}
              </span>
            </div>

            {timedOut && (
              <a
                href={directWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kinetic inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] sm:min-h-[38px] rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/30 transition-colors whitespace-nowrap"
              >
                <Youtube size={14} className="shrink-0" />
                <span>
                  {lang === 'ar' ? 'فتح مباشرة على يوتيوب' : 'Open directly on YouTube'}
                </span>
                <ExternalLink size={12} className="shrink-0" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
