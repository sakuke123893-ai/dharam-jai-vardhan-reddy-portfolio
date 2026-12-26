import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Layers } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/portfolio';

export function AmbientGlassBackdrop() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const orbOneY = useTransform(smoothProgress, [0, 1], ['0%', '26%']);
  const orbTwoY = useTransform(smoothProgress, [0, 1], ['0%', '-22%']);
  const orbThreeX = useTransform(smoothProgress, [0, 1], ['-4%', '16%']);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden no-print"
      aria-hidden="true"
    >
      {/* Velvet obsidian-ruby canvas */}
      <div className="absolute inset-0 bg-[#090406]" />

      {/* Vibrant crimson-rose refracting glass light field */}
      <motion.div
        style={{ y: orbOneY }}
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.58, 0.78, 0.58],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-[16%] -left-[10%] h-[58vw] max-h-[820px] w-[58vw] max-w-[820px] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.34)_0%,rgba(225,29,72,0.16)_38%,transparent_72%)] blur-3xl will-change-transform"
      />

      {/* Secondary vibrant coral-amber light refraction */}
      <motion.div
        style={{ y: orbTwoY }}
        animate={{
          scale: [1, 1.14, 1],
          opacity: [0.42, 0.65, 0.42],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.5,
        }}
        className="absolute top-[24%] -right-[14%] h-[52vw] max-h-[760px] w-[52vw] max-w-[760px] rounded-full bg-[radial-gradient(circle_at_center,rgba(251,113,133,0.28)_0%,rgba(249,115,22,0.12)_42%,transparent_72%)] blur-3xl will-change-transform"
      />

      {/* Deep ruby-magenta bottom caustic */}
      <motion.div
        style={{ x: orbThreeX }}
        animate={{
          scale: [1, 1.09, 1],
          opacity: [0.34, 0.52, 0.34],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        className="absolute -bottom-[22%] left-[20%] h-[50vw] max-h-[700px] w-[50vw] max-w-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(157,23,77,0.36)_0%,rgba(225,29,72,0.12)_45%,transparent_72%)] blur-3xl will-change-transform"
      />

      {/* Fine optical dot texture */}
      <div className="glass-noise absolute inset-0 opacity-[0.22]" />

      {/* Subtle horizon depth vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090406]/30 via-transparent to-[#090406]/85" />
    </div>
  );
}

export function ScrollBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-gradient-to-r from-rose-500 via-pink-400 to-orange-400 pointer-events-none no-print"
    />
  );
}

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = '',
  enableTilt = false,
  onClick,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}% ${mouseY}%, rgba(251, 113, 133, 0.16), transparent 58%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((event.clientX - rect.left) / rect.width) * 100;
    const yPct = ((event.clientY - rect.top) / rect.height) * 100;
    mouseX.set(xPct);
    mouseY.set(yPct);

    if (enableTilt) {
      const normalizedX = (xPct - 50) / 50;
      const normalizedY = (yPct - 50) / 50;
      rawRotateX.set(-normalizedY * 4);
      rawRotateY.set(normalizedX * 4);
    }
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        enableTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`glass-surface group relative overflow-hidden rounded-2xl transition-colors duration-200 ${className}`}
    >
      {/* Pointer-tracking vibrant crimson specular sheen */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealBlockProps) {
  const initialMap = {
    up: { opacity: 0, y: 26 },
    left: { opacity: 0, x: -28 },
    right: { opacity: 0, x: 28 },
    scale: { opacity: 0, scale: 0.94, y: 14 },
  };
  const targetMap = {
    up: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    scale: { opacity: 1, scale: 1, y: 0 },
  };

  return (
    <motion.div
      initial={initialMap[direction]}
      whileInView={targetMap[direction]}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function MarqueeRibbon() {
  const sequence = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="relative overflow-hidden border-y border-rose-500/20 bg-rose-500/[0.04] py-4 backdrop-blur-xl no-print"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {sequence.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-base tracking-wide text-slate-100/90 sm:text-lg">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#19090e] via-[#2b0f18] to-[#0d0508] p-6 text-center ${className}`}
      >
        <Layers className="h-7 w-7 text-rose-300/70" aria-hidden="true" />
        <span className="font-display text-sm text-slate-200">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
