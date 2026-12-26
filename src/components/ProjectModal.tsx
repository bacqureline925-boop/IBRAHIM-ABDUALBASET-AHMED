import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { ProjectItem, RESUME_URL } from '../data/portfolioData';
import { ProjectMedia } from './ProjectMedia';
import { RollingButton } from './RollingButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  onClose: () => void;
  onSelect: (project: ProjectItem) => void;
  onContact: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectModal({
  project,
  allProjects,
  onClose,
  onSelect,
  onContact,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const currentIdx = project
    ? allProjects.findIndex((p) => p.slug === project.slug)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-2 md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
        >
          <motion.article
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="relative w-full max-w-5xl max-h-[92vh] bg-background text-foreground border border-border overflow-y-auto flex flex-col"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 md:px-8 py-4 bg-background/95 backdrop-blur-md border-b border-ui">
              <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                <span className="font-bold text-foreground">{project.indexLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="hidden sm:inline tabular-nums">{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="h-9 w-9 flex items-center justify-center rounded-xs border border-border bg-background text-foreground hover:bg-foreground hover:text-background transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Hero Media + Summary Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-ui">
              <div className="lg:col-span-5 aspect-square lg:aspect-auto lg:min-h-[380px] border-b lg:border-b-0 lg:border-r border-ui bg-black overflow-hidden">
                <ProjectMedia src={project.thumbnail} alt={project.title} />
              </div>

              <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-mono text-muted-foreground mb-3">
                    {project.role} · {project.location}
                  </p>
                  <h2 id="modal-project-title" className="type-h3 mb-4">
                    {project.title}
                  </h2>
                  <p className="text-base-bold text-foreground mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-base-regular text-muted-foreground leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-ui">
                  {project.outcomes.map((o) => (
                    <div key={o.label}>
                      <p className="font-display text-xl md:text-2xl text-foreground tabular-nums">
                        {o.value}
                      </p>
                      <p className="text-xs font-mono text-muted-foreground mt-1">
                        {o.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Deep Dive */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-ui">
              <div className="md:col-span-4 p-6 md:p-8 border-b md:border-b-0 md:border-r border-ui">
                <h3 className="text-sm-medium font-bold text-foreground mb-3 uppercase">
                  The Challenge
                </h3>
                <p className="text-sm-regular text-muted-foreground leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="md:col-span-4 p-6 md:p-8 border-b md:border-b-0 md:border-r border-ui">
                <h3 className="text-sm-medium font-bold text-foreground mb-3 uppercase">
                  The Move
                </h3>
                <p className="text-sm-regular text-muted-foreground leading-relaxed">
                  {project.solution}
                </p>
              </div>
              <div className="md:col-span-4 p-6 md:p-8">
                <h3 className="text-sm-medium font-bold text-foreground mb-3 uppercase">
                  Deliverables
                </h3>
                <ul className="flex flex-col gap-2 text-sm-regular text-muted-foreground">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-foreground font-bold" aria-hidden="true">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Original Gallery Shots */}
            {project.gallery.length > 1 && (
              <div className="p-5 md:p-8 border-b border-ui flex flex-col gap-4 bg-muted/20">
                <p className="text-xs font-mono font-bold uppercase text-muted-foreground">
                  Visual Showcase
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.gallery.map((shot, idx) => (
                    <div
                      key={shot}
                      className="w-full aspect-video border border-ui overflow-hidden bg-black"
                    >
                      <ProjectMedia
                        src={shot}
                        alt={`${project.title} visual ${idx + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="p-5 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/40">
              <div className="flex flex-wrap items-center gap-3">
                <RollingButton
                  label="Talk about this"
                  hoverLabel="Let's connect"
                  onClick={() => {
                    onClose();
                    onContact();
                  }}
                  size="md"
                />
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs md:text-sm font-mono font-bold text-foreground underline underline-offset-4 hover:text-muted-foreground whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Resume PDF
                </a>
              </div>

              {prevProject && nextProject && allProjects.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelect(prevProject)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold rounded-xs border border-border bg-background hover:bg-foreground hover:text-background transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect(nextProject)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono font-bold rounded-xs border border-border bg-background hover:bg-foreground hover:text-background transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Next
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
