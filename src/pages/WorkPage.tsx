import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PROJECTS,
  AI_LAB_ITEMS,
  ProjectItem,
} from '../data/portfolioData';
import { ProjectMedia } from '../components/ProjectMedia';
import { RollingButton } from '../components/RollingButton';
import { emitCursorPill } from '../components/CustomCursor';

interface WorkPageProps {
  onOpenProject: (project: ProjectItem) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

type TabKey = 'showcase' | 'ai-lab' | 'behind-the-ops';

const ROTATING_PHRASES = [
  'of the day.',
  'of the year.',
  'that went live.',
  'that stayed shy.',
];

export function WorkPage({ onOpenProject }: WorkPageProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('showcase');
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: 'showcase', label: 'Showcase', count: PROJECTS.length },
    { key: 'ai-lab', label: 'AI Lab', count: AI_LAB_ITEMS.length },
    { key: 'behind-the-ops', label: 'Behind the Ops', count: 0 },
  ];

  const items =
    activeTab === 'showcase'
      ? PROJECTS
      : activeTab === 'ai-lab'
      ? AI_LAB_ITEMS
      : [];

  return (
    <main className="w-full min-h-screen pt-28 md:pt-36">
      <section className="section-container pb-12 md:pb-16 border-b border-ui">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h1 className="type-h2">
            <span className="text-foreground">Work </span>
            <span className="text-accent-foreground inline-block relative">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phraseIdx}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="inline-block"
                >
                  {ROTATING_PHRASES[phraseIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base-regular text-muted-foreground">
            Real bilingual consulting wins, operational audits, financial literacy rooms, and student-support playbooks—all backed by Ibrahim&apos;s CV.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`cursor-pointer inline-flex items-center gap-2.5 px-4 py-2.5 text-xs md:text-sm font-mono font-bold rounded-xs border transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-primary text-black border-foreground'
                    : 'bg-background text-foreground border-ui hover:border-foreground'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    active ? 'opacity-80' : 'text-muted-foreground'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="w-full">
        <AnimatePresence mode="wait">
          {items.length > 0 ? (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="flex flex-col"
            >
              {items.map((project, idx) => {
                const thumbLeft = idx % 2 === 0;
                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="grid grid-cols-1 md:grid-cols-12 border-b border-ui group"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      onMouseEnter={() => emitCursorPill('VIEW DETAILS')}
                      onMouseLeave={() => emitCursorPill(null)}
                      className={`md:col-span-5 aspect-square md:aspect-auto md:min-h-[380px] relative overflow-hidden cursor-pointer border-b md:border-b-0 bg-black ${
                        thumbLeft
                          ? 'md:border-r border-ui md:order-1'
                          : 'md:border-l border-ui md:order-2'
                      }`}
                    >
                      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                        <ProjectMedia src={project.thumbnail} alt={project.title} />
                      </div>
                      <span className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-black/80 text-white text-xs font-mono font-bold rounded-xs">
                        {project.indexLabel}
                      </span>
                    </button>

                    <div
                      className={`md:col-span-7 p-6 md:p-10 lg:p-14 flex flex-col justify-between gap-8 ${
                        thumbLeft ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground mb-4">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.location}</span>
                        </div>
                        <h2 className="type-h3 mb-4 group-hover:translate-x-1 transition-transform duration-200">
                          {project.title}
                        </h2>
                        <p className="text-base-bold text-foreground mb-3">
                          {project.tagline}
                        </p>
                        <p className="text-base-regular text-muted-foreground max-w-2xl leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-ui">
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
                          {project.outcomes.slice(0, 2).map((o) => (
                            <span key={o.label} className="text-muted-foreground">
                              <strong className="text-foreground tabular-nums">
                                {o.value}
                              </strong>{' '}
                              {o.label}
                            </span>
                          ))}
                        </div>
                        <RollingButton
                          label="View details"
                          hoverLabel="View details"
                          onClick={() => onOpenProject(project)}
                          size="md"
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty-ops"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="section-container py-24 md:py-36 flex flex-col items-center text-center gap-5"
            >
              <h2 className="type-h3">Still cooking.</h2>
              <p className="max-w-md text-base-regular text-muted-foreground">
                Behind-the-scenes ops notes and new CRM workflow breakdowns drop right here once live.
              </p>
              <RollingButton
                label="Back to Showcase"
                hoverLabel="See 6 projects"
                onClick={() => setActiveTab('showcase')}
                size="md"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
