'use client';
import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const src = window.innerWidth <= 768 ? '/assets/video/hero-m.mp4' : '/assets/video/hero.mp4';
    v.src = src;
    const play = () => v.play().catch(() => {});
    v.addEventListener('canplay', play, { once: true });
    play();
  }, []);
  return (
    <video
      ref={ref}
      className="hero-video"
      poster="/assets/images/general/hero-poster.jpg"
      muted
      playsInline
      loop
      autoPlay
      preload="metadata"
      aria-hidden="true"
    />
  );
}
