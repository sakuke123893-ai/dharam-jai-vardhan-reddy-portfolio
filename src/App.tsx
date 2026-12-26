import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import {
  ASSETS,
  CREDENTIALS,
  FilterKey,
  PROFILE,
  PROJECT_FILTERS,
  PROJECTS,
  ProjectItem,
  REFERENCE_QUOTE,
  SKILL_GROUPS,
} from './data/portfolio';
import {
  AmbientGlassBackdrop,
  AnimatedCounter,
  GlassCard,
  MarqueeRibbon,
  RevealBlock,
  SafeImage,
  ScrollBeam,
} from './components/GlassPrimitives';
import { Header } from './components/Header';
import { CoverStage } from './components/CoverStage';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ResumeModal } from './components/ResumeModal';
import { ContactSection } from './components/ContactSection';

const ANIMATED_HERO_METRICS = [
  { numeric: 4, suffix: '+', label: 'Featured Projects', detail: 'AI, Web & Games' },
  { numeric: 2, suffix: 'x', label: 'Industry Certifications', detail: 'Infosys & LinkedIn' },
  { numeric: 2028, suffix: '', label: 'B.Tech Computer Science', detail: 'Expected Graduation' },
  { numeric: 100, suffix: '%', label: 'Parameterized SQL', detail: 'Security-First Code' },
];

const ANIMATED_IMPACT_METRICS = [
  {
    numeric: 9,
    suffix: ' Models',
    label: 'Resilient AI Router',
    description:
      'Built a latency-ordered fallback ladder with cooldowns inside the voice assistant so failed aliases never stall a session.',
  },
  {
    numeric: 4,
    suffix: ' Systems',
    label: 'Open Source on GitHub',
    description:
      'Shipped diverse builds spanning live voice AI, NLP resume scoring, smart parking dashboards, and Pygame development.',
  },
  {
    numeric: 0,
    suffix: ' Alerts',
    label: 'Security First',
    description:
      'Designed SQL architectures with strict parameterized queries and explicit confirmation guardrails for sensitive actions.',
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const aboutPortraitY = useTransform(scrollYProgress, [0.08, 0.36], [24, -24]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyEmail = () => {
    const email = PROFILE.email;
    const notify = () => {
      setCopiedEmail(true);
      setToastMessage(`Copied ${email}`);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(notify)
        .catch(() => {
          setToastMessage(`Email: ${email}`);
        });
    } else {
      setToastMessage(`Email: ${email}`);
    }
  };

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKeys.includes(activeFilter));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-[#F9F5F6]">
        <AmbientGlassBackdrop />
        <ScrollBeam />
        <Header />

        <main className="relative z-10 no-print">
          {/* Aesthetic Full-Viewport Poster & Glass Cover Before First Page */}
          <CoverStage />

          <MarqueeRibbon />

          {/* 01. About & Split-Screen Glassmorphism Hero */}
          <section
            id="about"
            aria-labelledby="about-heading"
            className="scroll-mt-24 pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-28 lg:pb-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                {/* Left Column: Staggered Editorial Intro */}
                <div className="flex flex-col justify-center lg:col-span-7">
                  <RevealBlock direction="left">
                    <p className="font-mono text-xs font-medium tracking-wide text-rose-400">
                      01. About · {PROFILE.availability}
                    </p>
                  </RevealBlock>

                  <RevealBlock direction="left" delay={0.08}>
                    <h2
                      id="about-heading"
                      className="mt-4 text-[clamp(2.5rem,5vw,4.2rem)] font-bold leading-[1.02] tracking-tight text-white [text-wrap:balance]"
                    >
                      Building Resilient Systems With Clarity &amp; Speed
                    </h2>
                  </RevealBlock>

                  <RevealBlock direction="up" delay={0.14}>
                    <p className="mt-4 font-display text-xl tracking-wide text-rose-300">
                      {PROFILE.roleLine}
                    </p>
                  </RevealBlock>

                  <RevealBlock direction="up" delay={0.2}>
                    <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-slate-300">
                      {PROFILE.lead}
                    </p>
                  </RevealBlock>

                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
                    {PROFILE.focusAreas.map((area, i) => (
                      <motion.span
                        key={area}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.24 + i * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-flex items-center gap-2"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-rose-400"
                        />
                        {area}
                      </motion.span>
                    ))}
                  </div>

                  {/* Primary & Secondary Actions */}
                  <RevealBlock direction="up" delay={0.32}>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <a
                        href="#contact"
                        className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-rose-500 px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(244,63,94,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                      >
                        Hire Me / Contact
                      </a>
                      <button
                        type="button"
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl glass-button px-5 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      >
                        <FileText className="h-4 w-4 text-rose-400" />
                        <span>View Resume</span>
                      </button>
                      <a
                        href={PROFILE.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      >
                        <MessageCircle className="h-4 w-4 text-rose-400" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </RevealBlock>
                </div>

                {/* Right Column: Parallax Frosted Ruby Glass Portrait Frame */}
                <RevealBlock
                  direction="right"
                  delay={0.14}
                  className="relative flex min-h-[390px] lg:col-span-5 lg:min-h-[460px]"
                >
                  <motion.div
                    style={{ y: aboutPortraitY }}
                    className="h-full w-full"
                  >
                    <GlassCard
                      enableTilt
                      className="flex h-full w-full flex-col overflow-hidden rounded-3xl"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(244,63,94,0.28)_0%,rgba(136,19,55,0.12)_50%,transparent_80%)]"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span className="font-mono text-rose-300">
                            Profile
                          </span>
                          <span>B.Tech CSE &rsquo;28</span>
                        </div>

                        <div className="my-5 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#12060A]/60 shadow-2xl">
                          <SafeImage
                            src={ASSETS.profilePhoto}
                            alt={`Portrait of ${PROFILE.fullName}`}
                            fallbackTitle={PROFILE.fullName}
                            className="h-full max-h-[340px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-white/12 pt-4">
                          <div className="min-w-0">
                            <p className="truncate font-display text-lg font-semibold tracking-wide text-white">
                              {PROFILE.fullName}
                            </p>
                            <p className="truncate text-xs text-slate-300">
                              Full-Stack · Data Analytics · Cloud AI
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={PROFILE.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="GitHub profile"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass-button text-slate-200 transition-colors hover:text-white"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                            <a
                              href={PROFILE.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="LinkedIn profile"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg glass-button text-slate-200 transition-colors hover:text-white"
                            >
                              <Linkedin className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                </RevealBlock>
              </div>

              {/* Full-Width 4-Column Animated Metrics Rail */}
              <RevealBlock direction="scale" delay={0.18} className="mt-10 sm:mt-14 lg:mt-16">
                <div className="glass-surface grid grid-cols-2 overflow-hidden rounded-2xl md:grid-cols-4">
                  {ANIMATED_HERO_METRICS.map((metric, idx) => (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`flex flex-col justify-between p-4 sm:p-6 border-white/10 ${
                        idx % 2 === 0 ? 'border-r' : ''
                      } ${idx < 2 ? 'border-b md:border-b-0' : ''} ${
                        idx === 1 ? 'md:border-r' : ''
                      }`}
                    >
                      <span className="font-display text-3xl font-bold tracking-tight text-rose-400 tabular-nums sm:text-4xl">
                        <AnimatedCounter
                          value={metric.numeric}
                          suffix={metric.suffix}
                          duration={1.15}
                        />
                      </span>
                      <div className="mt-2">
                        <p className="text-xs font-semibold text-white sm:text-sm">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">
                          {metric.detail}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </RevealBlock>
            </div>
          </section>

          {/* 02. Technical Toolbelt */}
          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="scroll-mt-24 py-14 sm:py-20 lg:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealBlock direction="left" className="mb-12 max-w-2xl">
                <p className="font-mono text-xs tracking-wide text-rose-400">
                  02. Core Competencies
                </p>
                <h2
                  id="skills-heading"
                  className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]"
                >
                  Technical Toolbelt
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Categorized engineering foundations spanning modern web
                  frameworks, relational databases, analytics, and cloud
                  systems.
                </p>
              </RevealBlock>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SKILL_GROUPS.map((group, idx) => (
                  <RevealBlock
                    key={group.id}
                    direction={idx % 2 === 0 ? 'up' : 'scale'}
                    delay={idx * 0.08}
                  >
                    <GlassCard
                      enableTilt
                      className="flex h-full flex-col justify-between p-6"
                    >
                      <div>
                        <span className="font-mono text-xs text-rose-400 tabular-nums">
                          {group.index}
                        </span>
                        <h3 className="mt-3 text-2xl font-bold tracking-wide text-white">
                          {group.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-slate-400">
                          {group.description}
                        </p>
                      </div>

                      <ul className="mt-6 flex flex-col divide-y divide-white/[0.08] border-t border-white/10 pt-2">
                        {group.items.map((item, itemIdx) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -14 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.42,
                              delay: idx * 0.06 + itemIdx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            whileHover={{ x: 6 }}
                            className="py-2.5 text-sm text-slate-200 transition-colors hover:text-rose-300"
                          >
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </GlassCard>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </section>

          {/* 03. Featured Projects Showcase */}
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="scroll-mt-24 py-14 sm:py-20 lg:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 lg:flex-row lg:items-end">
                <RevealBlock direction="left" className="max-w-2xl">
                  <p className="font-mono text-xs tracking-wide text-rose-400">
                    03. Production Systems
                  </p>
                  <h2
                    id="projects-heading"
                    className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]"
                  >
                    Featured Projects
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                    End-to-end engineering systems combining real-time sensor
                    telemetry, AI automation, and cloud intelligence.
                  </p>
                </RevealBlock>

                {/* Shared-element vibrant crimson spring filter controls — swipeable single line on mobile */}
                <RevealBlock direction="right" delay={0.1} className="max-w-full overflow-hidden">
                  <div
                    role="tablist"
                    aria-label="Filter projects by technology"
                    className="glass-surface no-scrollbar flex w-full max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-2xl p-1.5 sm:inline-flex sm:w-auto"
                  >
                    {PROJECT_FILTERS.map((filter) => {
                      const active = activeFilter === filter.id;
                      return (
                        <button
                          key={filter.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveFilter(filter.id)}
                          className={`relative min-h-[38px] rounded-xl px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                            active
                              ? 'text-white'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="activeFilterGlass"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-xl bg-rose-500 shadow-[0_8px_18px_-6px_rgba(244,63,94,0.65)]"
                            />
                          )}
                          <span className="relative z-10">{filter.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </RevealBlock>
              </div>

              <motion.div layout className="grid gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 28, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{
                        duration: 0.45,
                        delay: (index % 2) * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <GlassCard
                        enableTilt
                        className="flex h-full flex-col"
                      >
                        {/* Media Frame */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#12060A]">
                          <SafeImage
                            src={project.image}
                            alt={project.title}
                            fallbackTitle={project.title}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#090406]/80 via-[#090406]/10 to-rose-950/20"
                          />
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                          <div>
                            <p className="text-xs font-medium text-rose-400">
                              {project.category} · {project.year}
                            </p>
                            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                              {project.title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-300">
                              {project.summary}
                            </p>
                          </div>

                          <div className="mt-7 border-t border-white/10 pt-5">
                            <p className="text-xs leading-relaxed text-slate-400">
                              {project.tags.slice(0, 5).join('  ·  ')}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-rose-500 px-4 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(244,63,94,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                              >
                                <span>Architecture Flow</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </button>
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl glass-button px-4 text-xs font-medium text-slate-100 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                              >
                                <Github className="h-3.5 w-3.5" />
                                <span>Source Code</span>
                              </a>
                              {project.hasLiveDemo && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[42px] items-center gap-1.5 px-2 text-xs font-medium text-rose-300 transition-colors hover:text-rose-200 whitespace-nowrap"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  <span>Live Demo</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* 04. Verified Credentials & Academic Milestone */}
          <section
            id="credentials"
            aria-labelledby="credentials-heading"
            className="scroll-mt-24 py-14 sm:py-20 lg:py-28"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealBlock direction="left" className="mb-12 max-w-2xl">
                <p className="font-mono text-xs tracking-wide text-rose-400">
                  04. Verified Credentials
                </p>
                <h2
                  id="credentials-heading"
                  className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]"
                >
                  Certifications &amp; Milestones
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Industry specializations and academic foundations validating
                  hands-on engineering skills.
                </p>
              </RevealBlock>

              <GlassCard className="divide-y divide-white/10">
                {CREDENTIALS.map((item, idx) => (
                  <RevealBlock
                    key={item.id}
                    direction={idx % 2 === 0 ? 'left' : 'right'}
                    delay={idx * 0.08}
                    className="grid gap-4 p-6 transition-colors duration-200 hover:bg-rose-500/[0.04] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    <div className="lg:col-span-3">
                      <p className="font-mono text-xs text-rose-400">
                        {item.period}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{item.kind}</p>
                    </div>

                    <div className="lg:col-span-6">
                      <h3 className="text-2xl font-bold tracking-wide text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-300">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="lg:col-span-3 lg:flex lg:justify-end">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-rose-300 transition-colors hover:text-rose-200 whitespace-normal sm:whitespace-nowrap"
                      >
                        <span>{item.urlLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </RevealBlock>
                ))}
              </GlassCard>
            </div>
          </section>

          {/* 05. Proven Value & Academic Reference */}
          <section
            aria-labelledby="impact-heading"
            className="py-12 sm:py-16 lg:py-24"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealBlock direction="left" className="mb-10 max-w-2xl sm:mb-12">
                <p className="font-mono text-xs tracking-wide text-rose-400">
                  05. Proven Value
                </p>
                <h2
                  id="impact-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]"
                >
                  Why Hire Me
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
                  Focused on practical engineering that optimizes workflows,
                  hardens data layers, and delivers measurable results.
                </p>
              </RevealBlock>

              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                {ANIMATED_IMPACT_METRICS.map((item, idx) => (
                  <RevealBlock
                    key={item.label}
                    direction="scale"
                    delay={idx * 0.09}
                  >
                    <GlassCard enableTilt className="h-full p-6 sm:p-7">
                      <p className="font-display text-4xl font-bold tracking-tight text-rose-400 tabular-nums sm:text-5xl">
                        <AnimatedCounter
                          value={item.numeric}
                          suffix={item.suffix}
                          duration={1.15}
                        />
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {item.label}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </GlassCard>
                  </RevealBlock>
                ))}
              </div>

              <RevealBlock direction="up" delay={0.14} className="mt-6">
                <GlassCard className="px-6 py-8 sm:px-10 sm:py-10">
                  <blockquote className="max-w-3xl font-display text-2xl leading-snug tracking-wide text-slate-100 sm:text-3xl [text-wrap:balance]">
                    &ldquo;{REFERENCE_QUOTE.text}&rdquo;
                  </blockquote>
                  <p className="mt-5 text-xs font-medium text-rose-400">
                    &mdash; {REFERENCE_QUOTE.author}
                  </p>
                </GlassCard>
              </RevealBlock>
            </div>
          </section>

          {/* 06. Contact */}
          <ContactSection onCopyEmail={handleCopyEmail} copied={copiedEmail} />
        </main>

        {/* Quiet Footer */}
        <footer className="relative z-10 border-t border-white/10 py-8 sm:py-10 no-print">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div>
              <p className="font-display text-lg font-bold tracking-wide text-white">
                {PROFILE.fullName}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
              <a
                href="#cover"
                className="transition-colors hover:text-rose-300 whitespace-nowrap"
              >
                Back to Top
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="transition-colors hover:text-rose-300 whitespace-nowrap"
              >
                Digital Resume
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-rose-300 whitespace-nowrap"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-rose-300 whitespace-nowrap"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="transition-colors hover:text-rose-300 whitespace-nowrap"
              >
                Email
              </a>
            </div>
          </div>
        </footer>

        {/* Modals */}
        <ArchitectureModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        {/* Subtle Clipboard Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-xl glass-surface-strong px-4 py-3 text-sm text-white no-print"
            >
              <Check className="h-4 w-4 text-rose-400" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
