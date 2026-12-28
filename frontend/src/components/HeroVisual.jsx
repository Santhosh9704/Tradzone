import { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/videos/stock-market-hero-loop.mp4';
const POSTER_SRC = '/videos/stock-market-hero-loop-poster.jpg';

const getReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Full-bleed hero background: the TradZone 3D stock-market video covers the
 * entire hero section edge to edge, with dark-teal gradient overlays so the
 * foreground copy stays readable.
 *
 * The poster image is always painted underneath the video, so visitors see a
 * finished frame instantly while the clip loads. The video only mounts when
 * motion is allowed; reduced-motion visitors and anyone whose video fails or
 * is blocked by autoplay policy keep the poster-only background.
 */
export default function HeroVisual() {
  const videoRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(getReducedMotion);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  const showVideo = !reducedMotion && !videoFailed;

  useEffect(() => {
    if (!showVideo) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    let cancelled = false;

    // Set muted imperatively too — some mobile browsers ignore the attribute
    // during hydration, which would otherwise block autoplay.
    video.muted = true;
    video.defaultMuted = true;

    const markReady = () => {
      if (!cancelled) setVideoReady(true);
    };

    const tryPlay = () => {
      const attempt = video.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch((error) => {
          if (cancelled) return;
          // AbortError only means another play() call superseded this one.
          if (error && error.name === 'AbortError') return;
          // Autoplay blocked (e.g. battery saver) — keep the poster fallback.
          setVideoFailed(true);
        });
      }
    };

    tryPlay();
    if (video.readyState >= 2) markReady();

    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('playing', markReady);

    return () => {
      cancelled = true;
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('playing', markReady);
    };
  }, [showVideo]);

  // Background layer: decorative, never intercepts clicks or focus.
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden bg-teal-900"
      role="img"
      aria-label="Animated 3D stock market candlestick chart with green and orange candles moving above a glowing teal grid"
    >
      {/* Poster underneath: instant first paint, loading state and static fallback */}
      <img
        src={POSTER_SRC}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[68%_50%] lg:object-center"
        draggable="false"
        loading="eager"
        decoding="async"
      />

      {showVideo && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover object-[68%_50%] transition-opacity duration-700 lg:object-center ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          tabIndex={-1}
          aria-hidden="true"
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
        />
      )}

      {/* Dark-teal scrim: stronger behind the copy (left / mobile) and lighter over the animation */}
      <div className="absolute inset-0 bg-teal-900/55 sm:bg-teal-900/35 lg:bg-teal-900/5" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-teal-950/95 via-teal-950/50 to-transparent lg:via-teal-950/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/0 to-teal-950/35" aria-hidden="true" />
    </div>
  );
}
