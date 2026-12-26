import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { SafeImage } from './GlassPrimitives';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setActiveStep(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="arch-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090406]/82 p-3 backdrop-blur-md sm:p-6 no-print"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface-strong relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl"
          >
            {/* Header Artwork */}
            <div className="relative h-48 shrink-0 overflow-hidden sm:h-56">
              <SafeImage
                src={project.image}
                alt={project.title}
                fallbackTitle={project.title}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#12060A] via-[#12060A]/65 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture view"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute right-6 bottom-5 left-6">
                <p className="text-xs font-medium text-rose-400">
                  {project.category} · {project.year}
                </p>
                <h2
                  id="arch-modal-title"
                  className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-8 sm:py-7">
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.summary}
              </p>

              {/* Interactive System Flow */}
              <div className="mt-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-white">
                    End-to-End Architecture Flow
                  </h3>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    Stage {String(activeStep + 1).padStart(2, '0')} /{' '}
                    {String(project.architectureSteps.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architectureSteps.map((step, index) => {
                    const isActive = index === activeStep;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => setActiveStep(index)}
                        className={`relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                          isActive
                            ? 'border-rose-400/55 bg-rose-500/15 text-white'
                            : 'border-white/10 bg-white/[0.025] text-slate-300 hover:border-white/20 hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-rose-300">
                            0{index + 1} · {step.layer}
                          </span>
                          {index < project.architectureSteps.length - 1 && (
                            <ArrowRight
                              className="hidden h-3.5 w-3.5 text-slate-500 lg:block"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span className="mt-3 block font-display text-sm font-semibold text-white">
                          {step.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  key={`${project.id}-${activeStep}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-200"
                >
                  <span className="font-medium text-rose-400">
                    {project.architectureSteps[activeStep]?.label}:{' '}
                  </span>
                  {project.architectureSteps[activeStep]?.detail}
                </motion.div>
              </div>

              {/* Engineering Highlights */}
              <div className="mt-8 border-t border-white/10 pt-7">
                <h3 className="text-base font-semibold text-white">
                  Engineering Highlights & Technical Solutions
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unboxed Stack Metadata */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-medium text-slate-400">
                  Technologies Used
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  {project.tags.join('  ·  ')}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/25 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-rose-500 px-4 text-xs font-semibold text-white transition-colors hover:bg-rose-400 whitespace-nowrap"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source Code</span>
                </a>
                {project.hasLiveDemo && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl glass-button px-4 text-xs font-medium text-slate-100 whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center px-3 text-xs font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
