import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { PROFILE, RESUME_SUMMARY, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090406]/82 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-resume-shell glass-surface-strong flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl sm:rounded-3xl"
          >
            {/* Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/25 px-4 py-3 sm:px-8 sm:py-4">
              <span className="truncate text-xs font-medium text-slate-200 sm:text-sm">
                Digital Resume · {PROFILE.shortName}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-rose-500 px-3 text-xs font-semibold text-white transition-colors hover:bg-rose-400 whitespace-nowrap sm:px-4"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass-button text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Resume Sheet */}
            <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-10 sm:py-9">
              <div className="border-b border-white/12 pb-6">
                <h2
                  id="resume-modal-title"
                  className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {PROFILE.fullName}
                </h2>
                <p className="mt-1.5 text-sm text-rose-400">
                  Computer Science Engineering Student (Class of 2028) · Full-Stack & Data Analytics
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-300">
                  {PROFILE.email} · {PROFILE.phoneDisplay} · linkedin.com/in/
                  {PROFILE.linkedinHandle} · github.com/{PROFILE.githubHandle}
                </p>
              </div>

              <div className="mt-6 space-y-7 text-sm">
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                    Professional Summary
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-200">
                    {RESUME_SUMMARY.headline}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                    Education
                  </h3>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-base font-semibold text-white">
                      Bachelor of Technology in Computer Science & Engineering
                    </span>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      2024 – 2028 (Expected)
                    </span>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-slate-300">
                    Coursework: {RESUME_SUMMARY.educationCoursework}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                    Technical Competencies
                  </h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.id}>
                        <span className="font-medium text-white">
                          {group.title}:{' '}
                        </span>
                        <span className="text-slate-300">
                          {group.items.join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                    Featured Engineering Projects
                  </h3>
                  <div className="mt-4 space-y-5">
                    {RESUME_SUMMARY.projects.map((proj) => (
                      <div key={proj.title}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-base font-semibold text-white">
                            {proj.title}
                          </span>
                          <span className="text-xs text-rose-400">
                            {proj.stack}
                          </span>
                        </div>
                        <ul className="mt-2 space-y-1.5 text-slate-300">
                          {proj.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="text-xs font-semibold tracking-wide text-slate-400">
                    Verified Certifications
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-slate-200">
                    {RESUME_SUMMARY.certifications.map((cert) => (
                      <li key={cert} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-400"
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
