import { useEffect, useRef, useState } from 'react';

const DOT_COLORS = ['#22d3ee', '#60a5fa', '#a78bfa', '#f472b6'];

export default function VideoBackground() {
  const [videoFailed, setVideoFailed] = useState(false);
  const [fallbackImgFailed, setFallbackImgFailed] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const handleCanPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay is blocked, keep video element without drawing extra dots
          // unless the video itself fails to load.
        });
      }
    };

    video.addEventListener('canplay', handleCanPlay);
    return () => video.removeEventListener('canplay', handleCanPlay);
  }, [videoFailed]);

  useEffect(() => {
    if (!videoFailed) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const dotCount = Math.max(24, Math.min(54, Math.floor(width / 32)));
    const dots = Array.from({ length: dotCount }, (_, i) => ({
      x: Math.random() * width,
      baseY: Math.random() * height,
      radius: 1.8 + Math.random() * 2.2,
      speed: 0.28 + Math.random() * 0.42,
      stepFreq: 0.045 + Math.random() * 0.04,
      stepAmp: 2.2 + Math.random() * 2.8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.55 + Math.random() * 0.35,
      color: DOT_COLORS[i % DOT_COLORS.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        if (!prefersReduced) {
          dot.x += dot.speed;
          if (dot.x - dot.radius > width) {
            dot.x = -dot.radius - Math.random() * 40;
            dot.baseY = Math.random() * height;
          }
        }

        // Smooth left-to-right walk with a subtle step-like bounce
        const bounceY = Math.abs(Math.sin(dot.x * dot.stepFreq + dot.phase)) * dot.stepAmp;
        const y = dot.baseY - bounceY;

        ctx.beginPath();
        ctx.arc(dot.x, y, dot.radius, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = dot.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [videoFailed]);

  return (
    <div className="video-bg" aria-hidden="true">
      {!fallbackImgFailed && (
        <img
          src="/cyan-background.jpg"
          alt=""
          className="video-bg__fallback"
          onError={() => setFallbackImgFailed(true)}
        />
      )}

      {!videoFailed && (
        <video
          ref={videoRef}
          className="video-bg__video"
          src="/cyan-background.mp4"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
        />
      )}

      {videoFailed && (
        <canvas ref={canvasRef} className="video-bg__canvas" />
      )}
    </div>
  );
}
