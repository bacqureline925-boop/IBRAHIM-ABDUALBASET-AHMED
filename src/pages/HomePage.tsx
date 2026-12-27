import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import gsap from 'gsap';
import {
  HERO_LINES,
  PROJECTS,
  CAREER_STEPS,
  ProjectItem,
  RoutePath,
} from '../data/portfolioData';
import { ScrollRevealText } from '../components/ScrollRevealText';
import { RollingButton } from '../components/RollingButton';
import { OverviewVideoCanvas } from '../components/OverviewVideoCanvas';
import { PlotTwistSection } from '../components/PlotTwistSection';
import { SkillBridgeBoard } from '../components/SkillBridgeBoard';
import { ProjectMedia } from '../components/ProjectMedia';
import { emitCursorPill } from '../components/CustomCursor';
import { PeelSticker } from '../components/PeelSticker';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function CareerStepCard({ step }: { step: (typeof CAREER_STEPS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isRight = step.side === 'right';

  return (
    <div ref={ref} className={`w-full flex ${isRight ? 'justify-end' : 'justify-start'}`}>
      <motion.div
        initial={{ opacity: 0, x: isRight ? 40 : -40, y: 18 }}
        animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.65, ease: EASE }}
        className={`w-full md:w-[68%] lg:w-[58%] border border-ui bg-background p-6 md:p-9 lg:p-11 flex flex-col gap-5 hover:border-foreground transition-colors duration-200 ${
          isRight ? 'md:text-right' : 'md:text-left'
        }`}
      >
        <span className="text-sm-medium font-mono font-bold text-muted-foreground tracking-wider">
          {step.label}
        </span>

        <div className="flex flex-col gap-1.5">
          {step.groups.map((line, li) => (
            <div
              key={li}
              className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
                isRight ? 'md:justify-end' : 'md:justify-start'
              }`}
            >
              {line.map((tok, ti) => {
                const cls = tok.muted
                  ? 'text-base-medium opacity-50'
                  : tok.largeMuted
                  ? 'text-lg-medium opacity-50'
                  : tok.large
                  ? 'text-lg-medium text-foreground'
                  : 'text-base-bold text-foreground';

                if (tok.href) {
                  return (
                    <a
                      key={ti}
                      href={tok.href}
                      download={tok.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cls} underline underline-offset-8 hover:bg-primary hover:text-black transition-colors px-1 -mx-1 rounded-xs`}
                    >
                      {tok.text}
                    </a>
                  );
                }

                return (
                  <span key={ti} className={cls}>
                    {tok.text}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function HomePage({ onNavigate, onOpenProject }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState(HERO_LINES[1].text);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-role-line', {
        y: 36,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const target = HERO_LINES[1].text;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let frame = 0;
    let timer = 0;

    const runScramble = () => {
      frame = 0;
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        frame += 1;
        setTypedText(
          target
            .split('')
            .map((ch, idx) => {
              if (ch === ' ' || ch === '.') return ch;
              if (idx < frame / 1.4) return target[idx];
              return chars[(idx * 7 + frame * 3) % chars.length];
            })
            .join('')
        );
        if (frame >= target.length * 1.45) {
          setTypedText(target);
          window.clearInterval(timer);
        }
      }, 28);
    };

    const startDelay = window.setTimeout(runScramble, 650);
    return () => {
      window.clearTimeout(startDelay);
      window.clearInterval(timer);
    };
  }, []);

  // Exact quang.studio 300vh desktop sticky horizontal scroll showcase
  const { scrollYProgress: workScroll } = useScroll({
    target: horizontalRef,
    offset: ['start start', 'end end'],
  });
  const bgTextX = useTransform(workScroll, [0, 1], ['20vw', '-60vw']);
  const cardsX = useTransform(workScroll, [0, 1], ['-40vw', '40vw']);

  const featuredProjects = PROJECTS.slice(0, 5);

  return (
    <main className="w-full overflow-x-clip">
      {/* 1. EXACT HERO SECTION */}
      <section
        ref={heroRef}
        className="relative flex flex-col justify-start overflow-hidden min-h-[100svh]"
        style={{
          paddingTop: '72px',
          paddingRight: 'var(--section-padding)',
          paddingBottom: 'var(--section-padding)',
          paddingLeft: 'var(--section-padding)',
        }}
      >
        <svg style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
          <defs>
            <filter
              id="hero-spray"
              x="-20%"
              y="-40%"
              width="140%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="1.2"
                numOctaves="4"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 8 -2"
                in="noise"
                result="dots"
              />
              <feComposite in="SourceGraphic" in2="dots" operator="in" />
            </filter>
          </defs>
        </svg>

        {/* Exact quang.studio floating hero sticker following cursor with 3D velocity tilt + scroll peel */}
        <PeelSticker heroRef={heroRef} />

        <div className="type-h1 w-full flex flex-col items-start gap-2 md:gap-3 pt-4 md:pt-8">
          {HERO_LINES.map((line) => (
            <span
              key={line.text}
              className="hero-role-line block w-full text-left md:whitespace-nowrap"
              style={{
                color: line.spray ? 'var(--spray-foreground)' : 'var(--foreground)',
              }}
            >
              {line.spray ? (
                <span style={{ filter: 'url(#hero-spray)' }} className="inline-block">
                  {line.text}
                </span>
              ) : (
                <span className="inline-block">{typedText}</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* 1b. EXACT OVERVIEW VIDEO SECTION */}
      <OverviewVideoCanvas />

      {/* 2. EXACT PLOT TWIST 3D SECTION */}
      <PlotTwistSection onNavigate={onNavigate} />

      {/* 3. EXACT MAGICAL BRIDGE + FULL-WIDTH DRAG-MATCH-GRID */}
      <section className="flex flex-col items-center justify-center w-full pt-28 md:pt-56 pb-0 md:pb-56 gap-20 md:gap-36">
        <div style={{ paddingInline: 'var(--section-padding)' }}>
          <ScrollRevealText
            text="LET ME BUILD A REAL BRIDGE CONNECTING YOUR NUMBERS → GROWTH."
            className="type-h2 text-center"
            breaksAfter={[4, 6]}
          />
        </div>
        <SkillBridgeBoard />
      </section>

      {/* 4. EXACT WORK SHOWCASE (300vh desktop sticky on normal bg-background canvas!) */}
      <section className="flex flex-col">
        {/* Desktop Pinned Horizontal Track */}
        <div ref={horizontalRef} className="relative hidden lg:flex flex-col" style={{ height: '300vh' }}>
          <div className="sticky top-0 h-screen overflow-hidden">
            <div className="relative w-full h-full" style={{ paddingBlock: 'var(--section-padding)' }}>
              <motion.div
                className="font-display font-normal whitespace-nowrap text-foreground"
                style={{ fontSize: '30vh', lineHeight: 1.75, x: bgTextX }}
              >
                MY REAL RECEIPTS
              </motion.div>

              <motion.div
                className="absolute flex gap-4 items-end left-0"
                style={{ x: cardsX, top: 'calc(48vh - 56px)' }}
              >
                {featuredProjects.map((project) => (
                  <motion.button
                    key={project.slug}
                    type="button"
                    onClick={() => onOpenProject(project)}
                    onMouseEnter={() => emitCursorPill('CLICK TO JUDGE')}
                    onMouseLeave={() => emitCursorPill(null)}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="shrink-0 w-[24vw] aspect-square border-2 border-background flex flex-col justify-between p-6 cursor-pointer relative overflow-hidden text-left group bg-black shadow-lg"
                  >
                    <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                      <ProjectMedia src={project.thumbnail} alt={project.title} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />
                    <span className="relative z-10 text-sm-regular text-white/90 font-bold">
                      {project.indexLabel}
                    </span>
                    <div className="relative z-10 flex flex-col gap-1 text-white">
                      <p className="text-base-bold">{project.title}</p>
                      <p className="text-sm-regular text-white/75">{project.category}</p>
                    </div>
                  </motion.button>
                ))}
              </motion.div>

              <div className="absolute bottom-0 left-0 z-10" style={{ padding: 'var(--section-padding)' }}>
                <RollingButton
                  variant="solid"
                  size="lg"
                  label="VIEW ALL WORK"
                  hoverLabel="LET'S GO →"
                  onClick={() => onNavigate('/work')}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Swipeable Work Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          viewport={{ once: true, margin: '-80px' }}
          className="lg:hidden flex flex-col gap-12 pt-24 pb-8"
        >
          <div className="flex flex-col gap-6" style={{ paddingInline: 'var(--section-padding)' }}>
            <h2 className="type-h2">MY REAL RECEIPTS</h2>
            <RollingButton
              variant="solid"
              size="lg"
              label="VIEW ALL WORK"
              hoverLabel="LET'S GO →"
              onClick={() => onNavigate('/work')}
              className="self-start"
            />
          </div>

          <div
            className="flex flex-row overflow-x-auto snap-x snap-mandatory gap-4"
            style={{ paddingInline: 'var(--section-padding)', scrollbarWidth: 'none' }}
          >
            {featuredProjects.map((project) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => onOpenProject(project)}
                className="shrink-0 w-[78vw] aspect-square border border-border flex flex-col justify-between p-5 relative overflow-hidden text-left snap-center bg-black"
              >
                <div className="absolute inset-0">
                  <ProjectMedia src={project.thumbnail} alt={project.title} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />
                <span className="relative z-10 text-xs font-mono font-bold text-white">
                  {project.indexLabel}
                </span>
                <div className="relative z-10 text-white">
                  <p className="text-base-bold">{project.title}</p>
                  <p className="text-xs font-mono text-white/75">{project.category}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. EXACT CAREER STEPS SECTION */}
      <section className="flex flex-col section-container pt-28 md:pt-56 pb-20 md:pb-44">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 md:mb-24">
          <ScrollRevealText
            text='HOW I THRIVE AFTER MAKING "NUMBERS" MAKE SENSE.'
            className="type-h2"
            breaksAfter={[2, 5]}
          />
          <RollingButton
            variant="solid"
            size="lg"
            label="ABOUT ME"
            hoverLabel="LET'S GO →"
            onClick={() => onNavigate('/about')}
            className="self-start lg:self-end"
          />
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {CAREER_STEPS.map((step) => (
            <CareerStepCard key={step.label} step={step} />
          ))}
        </div>
      </section>
    </main>
  );
}
