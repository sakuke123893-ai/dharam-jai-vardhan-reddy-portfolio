import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { ASSETS, PROFILE } from '../data/portfolio';
import { AnimatedCounter, SafeImage } from './GlassPrimitives';

const COVER_STATS = [
  { value: 4, suffix: '+', label: 'Systems Built' },
  { value: 2, suffix: 'x', label: 'Certifications' },
  { value: 2028, suffix: '', label: 'Class Of' },
];

export function CoverStage() {
  const stageRef = useRef<HTMLElement | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20 });

  const wordX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const wordY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const portraitX = useTransform(smoothX, [-1, 1], [14, -14]);
  const portraitY = useTransform(smoothY, [-1, 1], [8, -8]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.35]);
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={stageRef}
      id="cover"
      aria-label="Cover showcase"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-16 sm:pt-20 pb-0 no-print"
    >
      {/* Full-bleed atmospheric portrait bokeh */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.06, 1.12, 1.06] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
      >
        <SafeImage
          src={ASSETS.profilePhoto}
          alt=""
          fallbackTitle=""
          className="h-full w-full object-cover object-top blur-[56px] saturate-150 brightness-50"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_42%,rgba(225,29,72,0.34)_0%,rgba(9,4,6,0.92)_72%)]" />
      </motion.div>

      {/* Subtle crimson ambient bloom behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[14%] left-1/2 h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.28)_0%,rgba(190,18,60,0.12)_45%,transparent_72%)] blur-3xl lg:h-[480px] lg:w-[740px]"
      />

      {/* Aligned container matching Header and all sections */}
      <motion.div
        style={{ scale: frameScale, opacity: frameOpacity }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4"
      >
        {/* Subtle editorial line aligned with page container */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-[11px] font-medium tracking-wider text-slate-300 sm:pb-4 sm:text-xs"
        >
          <span className="truncate text-rose-400">
            Full-Stack Developer · Data Analytics
          </span>
          <span className="hidden sm:inline shrink-0 text-slate-300">
            Open for Opportunities · 2026
          </span>
        </motion.div>

        {/* Mobile / Tablet Poster Stack (<1024px) — clean zero-overlap visual hierarchy */}
        <div className="relative flex flex-1 flex-col justify-between pt-4 pb-6 lg:hidden">
          {/* Top Poster Band: Bold PORTFOLIO + Cutout Portrait cleanly centered */}
          <div className="relative flex flex-col items-center justify-end overflow-hidden pt-4">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-0 top-1 z-0 flex select-none justify-center"
            >
              <span className="poster-word-gradient font-display text-[clamp(4.4rem,22vw,9.5rem)] font-bold leading-[0.86] tracking-[-0.03em]">
                PORTFOLIO
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-8 sm:mt-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-8 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full bg-rose-500/30 blur-3xl"
              />
              <SafeImage
                src={ASSETS.dharamCutout}
                alt={`Studio portrait of ${PROFILE.fullName}`}
                fallbackTitle={PROFILE.fullName}
                className="relative z-10 mx-auto h-[265px] w-auto object-contain object-bottom drop-shadow-[0_14px_30px_rgba(0,0,0,0.72)] sm:h-[360px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#090406] to-transparent"
              />
            </motion.div>
          </div>

          {/* Identity Copy + Socials cleanly beneath portrait */}
          <div className="relative z-20 mt-4 text-center sm:mt-5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="font-sans text-base italic text-white/90 sm:text-lg"
            >
              Hello, I&rsquo;m
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-1 font-display text-[clamp(2.35rem,9vw,3.6rem)] font-bold leading-[0.96] tracking-[-0.01em] text-white [text-wrap:balance]"
            >
              DHARAM JAI VARDHAN REDDY
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-2 text-xs font-semibold tracking-wider text-rose-400 sm:text-sm"
            >
              CSE &rsquo;28 · Full-Stack &amp; Cloud AI
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.46 }}
              className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm"
            >
              Crafting resilient web platforms, live IoT telemetry systems, and
              data-driven architectures with precision and motion.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="mt-4 flex items-center justify-center gap-2.5"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-button text-slate-200 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-button text-slate-200 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-button text-slate-200 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass-button text-slate-200 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>

            {/* 3-Column Metrics + Full-Width CTA */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
              {COVER_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.54 + idx * 0.06 }}
                  className="text-center"
                >
                  <p className="font-display text-2xl font-bold leading-none text-rose-400 tabular-nums sm:text-3xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={1.05}
                    />
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-300">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.68 }}
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(244,63,94,0.65)] transition-colors hover:bg-rose-400 sm:w-auto sm:min-w-[220px]"
            >
              <span>Explore Portfolio</span>
              <ArrowDown className="h-4 w-4" />
            </motion.a>
          </div>
        </div>

        {/* Laptop / Desktop Editorial Poster Layout (>=1024px) */}
        <div className="relative hidden flex-1 lg:grid lg:grid-cols-12 lg:items-end lg:pt-2">
          {/* Monumental Vibrant Crimson Display Word spanning across the stage */}
          <motion.div
            aria-hidden="true"
            style={{ x: wordX, y: wordY }}
            initial={{ opacity: 0, y: 42, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-x-0 top-4 z-0 flex select-none justify-center overflow-hidden xl:top-6"
          >
            <span className="poster-word-gradient font-display text-[clamp(9.5rem,17.5vw,15.5rem)] font-bold leading-[0.86] tracking-[-0.03em]">
              PORTFOLIO
            </span>
          </motion.div>

          {/* Left Editorial Identity Stack */}
          <div className="relative z-20 flex flex-col justify-end lg:col-span-4 lg:pb-10 lg:pt-20 xl:pb-12">
            <motion.p
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-lg italic text-white/90 xl:text-xl"
            >
              Hello, I&rsquo;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.68, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 font-display text-[clamp(2.9rem,4.4vw,4.6rem)] font-bold leading-[0.94] tracking-[-0.01em] text-white"
            >
              DHARAM JAI
              <br />
              VARDHAN REDDY
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-sm font-semibold tracking-wider text-rose-400"
            >
              CSE &rsquo;28 · Full-Stack &amp; Cloud AI
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 max-w-xs text-sm leading-relaxed text-slate-300"
            >
              Crafting resilient web platforms, live IoT telemetry systems, and
              data-driven architectures with precision and motion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex items-center gap-2.5"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-200 transition-transform duration-200 hover:-translate-y-0.5 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-200 transition-transform duration-200 hover:-translate-y-0.5 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-200 transition-transform duration-200 hover:-translate-y-0.5 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-200 transition-transform duration-200 hover:-translate-y-0.5 hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Center Foreground Cutout Portrait of Dharam — responsive to laptop height */}
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            initial={{ opacity: 0, y: 54, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex w-full items-end justify-center self-end lg:col-span-5"
          >
            <motion.div
              style={{ y: scrollPortraitY }}
              className="relative w-full"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-rose-500/30 blur-3xl"
              />
              <SafeImage
                src={ASSETS.dharamCutout}
                alt={`Studio portrait of ${PROFILE.fullName}`}
                fallbackTitle={PROFILE.fullName}
                className="relative z-10 mx-auto h-[min(64vh,550px)] w-auto object-contain object-bottom drop-shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#090406] to-transparent"
              />
            </motion.div>
          </motion.div>

          {/* Right Floating Caption & Vibrant Crimson Metrics */}
          <div className="relative z-20 flex h-full flex-col items-end justify-between lg:col-span-3 lg:pb-10 lg:pt-20 xl:pb-12">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-rose-400/40 bg-rose-500/10 text-rose-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="max-w-[145px] text-xs leading-snug text-slate-300">
                Turning ideas into powerful digital systems.
              </p>
            </motion.div>

            <div className="flex w-full flex-col items-end gap-5">
              {COVER_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.48 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-right"
                >
                  <p className="font-display text-3xl font-bold leading-none text-rose-400 tabular-nums xl:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      duration={1.1}
                    />
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-300">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-rose-500 px-5 text-xs font-semibold text-white shadow-[0_12px_28px_-10px_rgba(244,63,94,0.65)] transition-all duration-200 hover:bg-rose-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              <span>Explore Portfolio</span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="inline-flex"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
