import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  expressiveSpring,
  fadeUpVariant,
  staggerContainerVariant,
} from '../utils/motionPresets';

const HERO_STREAM_URL =
  'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8';

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let hls: Hls | null = null;
    let isDisposed = false;

    const attemptPlay = () => {
      if (prefersReducedMotion || isDisposed) return;
      video.play().catch(() => {
        // Ignore browser autoplay restrictions when headless or power-saving
      });
    };

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: false,
      });

      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal && hls) {
          if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          } else {
            hls.destroy();
            hls = null;
          }
        }
      });

      hls.loadSource(HERO_STREAM_URL);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, attemptPlay);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HERO_STREAM_URL;
      video.addEventListener('loadedmetadata', attemptPlay, { once: true });
    }

    return () => {
      isDisposed = true;
      video.removeEventListener('loadedmetadata', attemptPlay);
      if (hls) {
        hls.destroy();
        hls = null;
      }
    };
  }, []);

  return (
    <section
      aria-label="AssistifySteve Hero"
      className="relative min-h-[760px] lg:min-h-screen flex items-center overflow-hidden bg-[#070b0a] text-white -mt-[74px] pt-[178px] pb-20 md:pt-[204px] md:pb-28"
    >
      {/* Background HLS Video */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden="true"
          className="w-full h-full object-cover opacity-60"
        />

        {/* Left-to-transparent & bottom-up readability gradients */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070b0a] via-[#070b0a]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070b0a] via-[#070b0a]/25 to-[#070b0a]/45"
        />
      </div>

      {/* Desktop 25% / 50% / 75% Vertical Grid Lines */}
      <div aria-hidden="true" className="hidden md:block absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-y-0 left-1/4 w-px bg-white/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-white/10" />
      </div>

      {/* Center-Top Horizontal Cyan/Dark-Green SVG Ellipse Glow */}
      <div
        aria-hidden="true"
        className="absolute -top-16 left-1/2 -translate-x-1/2 w-[960px] max-w-[140vw] h-[360px] z-[1] pointer-events-none overflow-visible"
      >
        <svg
          viewBox="0 0 920 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <filter id="hero-ellipse-glow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="25" />
            </filter>
            <linearGradient id="hero-ellipse-gradient" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#0b4f4a" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#2dd4bf" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#14532d" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <ellipse
            cx="460"
            cy="145"
            rx="340"
            ry="88"
            fill="url(#hero-ellipse-gradient)"
            filter="url(#hero-ellipse-glow)"
          />
        </svg>
      </div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariant}
          className="max-w-3xl"
        >
          {/* Floating 200x200px Liquid Glass Card shifted 50px upwards */}
          <motion.div variants={fadeUpVariant} className="inline-block -mb-2">
            <div className="liquid-glass-card w-[200px] h-[200px] rounded-2xl p-5 flex flex-col justify-between translate-y-[-50px] transition-transform duration-200 hover:-translate-y-[54px]">
              <span className="font-inter text-[14px] font-medium tracking-wider text-white/80">
                [ 2025 ]
              </span>

              <p className="font-inter text-[18px] font-medium leading-[1.2] text-white">
                Driven by{' '}
                <span className="font-serif-italic font-normal text-[21px] text-[#5ed29c]">
                  Practical
                </span>{' '}
                Systems
              </p>

              <p className="font-inter text-[11px] leading-[1.4] text-white/65">
                AssistifySteve — Virtual Assistant, Vibe Coder &amp; AI Web Developer.
              </p>
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={fadeUpVariant}
            className="font-jakarta font-bold text-[11px] uppercase tracking-[0.18em] text-[#5ed29c] mb-4"
          >
            AI-Assisted Web &amp; Daily IT Support
          </motion.p>

          {/* Main Display Headline */}
          <motion.h1
            variants={fadeUpVariant}
            className="font-inter font-extrabold uppercase tracking-tight text-[40px] sm:text-[56px] md:text-[72px] leading-[0.98] text-white"
          >
            AI WEB BUILDS.
            <br />
            RELIABLE IT CARE<span className="text-[#5ed29c]">.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUpVariant}
            className="mt-6 font-inter text-[14px] leading-relaxed text-white/70 max-w-[512px]"
          >
            Practical, dependable AI-assisted web development and day-to-day IT support tailored for
            small businesses and solo providers who need their digital tools to just work.
          </motion.p>

          {/* Primary CTA */}
          <motion.div variants={fadeUpVariant} className="mt-8 flex items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={expressiveSpring}
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#5ed29c] hover:bg-[#4ec18b] text-[#070b0a] font-inter text-xs font-bold uppercase tracking-wider whitespace-nowrap shadow-lg shadow-[#5ed29c]/15 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ed29c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070b0a]"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
