import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download } from 'lucide-react';
import {
  ORIGIN_MEDIA_ITEMS,
  RESUME_URL,
  RoutePath,
} from '../data/portfolioData';
import { AvatarSequenceCanvas } from '../components/AvatarSequenceCanvas';
import { RollingButton } from '../components/RollingButton';

interface AboutPageProps {
  onNavigate: (route: RoutePath) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const WORK_WITH_ME_PERKS = [
  {
    tag: '01 · ZERO LOST IN TRANSLATION',
    title: 'Bilingual AR / EN energy',
    copy: 'Native Arabic, fluent English, plus hands-on Indonesian workshop adaptation. Conversations stay smooth, warm, and crystal clear — no awkward misreads, ever.',
  },
  {
    tag: '02 · LOCKED-IN OPERATIONS',
    title: 'Receipts always match',
    copy: 'Four years in high-volume retail ops and systematic audits that cut stock discrepancies by 20%. Your spreadsheets, records, and CRM? Actually clean.',
  },
  {
    tag: '03 · MAIN-CHARACTER SUPPORT',
    title: 'No ghosting the process',
    copy: 'Fast WhatsApp & email follow-ups, calm step-by-step onboarding, and workshop facilitation that keeps students and clients locked in from first DM to enrolment.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [activeOriginIdx, setActiveOriginIdx] = useState<number>(0);

  // Auto-cycle origin images automatically (no manual selector buttons)
  useEffect(() => {
    if (ORIGIN_MEDIA_ITEMS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveOriginIdx((prev) => (prev + 1) % ORIGIN_MEDIA_ITEMS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="w-full">
      {/* Mixed Muted / Solid README Headline */}
      <section className="section-container pt-32 md:pt-48 pb-10 md:pb-16 border-b border-ui">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="type-h2 max-w-6xl"
        >
          <span className="text-accent-foreground">A personal README file about </span>
          <span className="text-foreground">a consultant </span>
          <span className="text-accent-foreground">who left </span>
          <span className="text-foreground">Yemen for Indonesia</span>
          <span className="text-accent-foreground">, studied finance, and ended up turning </span>
          <span className="text-foreground">Excel + Empathy</span>
          <span className="text-accent-foreground"> into a whole career.</span>
        </motion.h1>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xs bg-primary text-black border border-foreground text-xs md:text-sm font-mono font-bold hover:bg-foreground hover:text-background transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Resume PDF
          </a>
          <span className="text-xs md:text-sm font-mono text-muted-foreground">
            Arabic (Native) · English (Full Professional Fluency) · Banyumas, ID
          </span>
        </div>
      </section>

      {/* 48-FRAME SCROLL-SCRUBBED IBRAHIM AVATAR SEQUENCE */}
      <AvatarSequenceCanvas />

      {/* 3-Column Dashed Grid with Sticky Headers */}
      <section className="w-full border-b border-ui bg-background">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Column 1: My origin story + autoplaying slideshow (no manual selectors) */}
          <div className="flex flex-col md:col-span-4 border-b md:border-b-0 md:border-r border-ui">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">My origin story</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Before education consulting even hit my radar, my path started at{' '}
                <strong className="text-foreground">Al-Nahda School in Yemen</strong>{' '}
                (2016–2019), earning a partial scholarship for academic performance.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Then came the big leap: moving to{' '}
                <strong className="text-foreground">Banyumas, Indonesia</strong> to pursue
                a Bachelor of Finance &amp; Accounting at{' '}
                <strong className="text-foreground">
                  Muhammadiyah University of Purwokerto
                </strong>
                .
              </p>

              {/* Autoplaying origin slideshow (one image at a time, no buttons) */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-ui bg-muted mt-2">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={ORIGIN_MEDIA_ITEMS[activeOriginIdx].image}
                    src={ORIGIN_MEDIA_ITEMS[activeOriginIdx].image}
                    alt={`Origin moment ${activeOriginIdx + 1}`}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Column 2: How I thrive now */}
          <div className="flex flex-col md:col-span-4 border-b md:border-b-0 md:border-r border-ui">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">How I thrive now</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Four years inside{' '}
                <strong className="text-foreground">high-volume retail operations</strong>{' '}
                taught me fast how to read people, train new teammates, keep cash records
                tight, and cut stock discrepancies by{' '}
                <strong className="text-foreground">20%</strong>.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Alongside that, I ran{' '}
                <strong className="text-foreground">remote freelance advisory</strong> for
                small business owners and led{' '}
                <strong className="text-foreground">financial literacy workshops</strong>{' '}
                for youth and micro-entrepreneurs in both Arabic and Indonesian.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Now? I bring that exact blend of operational discipline and warm
                cross-cultural communication straight into{' '}
                <strong className="text-foreground">
                  student recruitment, onboarding, and client engagement
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Column 3: Finance still haunts me */}
          <div className="flex flex-col md:col-span-4">
            <div className="md:sticky md:top-16 md:z-10 bg-background border-b border-ui px-5 py-6 md:px-8 md:py-8 lg:px-12 lg:py-12">
              <h2 className="type-h3">Finance still haunts me</h2>
            </div>
            <div className="px-5 py-8 md:px-8 md:py-12 lg:px-12 lg:py-14 flex flex-col gap-6">
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                The funny part is, I never actually left numbers behind—I just switched
                who they serve.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Before, it was inventory counts, daily cash reconciliation, and Excel
                audits. Now it is{' '}
                <strong className="text-foreground">
                  CRM hygiene, enquiry follow-ups, and multi-step student journeys
                </strong>
                . Both are about helping people get from Point A to Point B without
                feeling confused, ignored, or ghosted by the process.
              </p>
              <p className="text-base-regular text-muted-foreground leading-[1.85]">
                Whether it&apos;s WhatsApp, email, or a live workshop room—clarity is the
                flex.
              </p>
              <div className="pt-4">
                <RollingButton
                  label="Work with me"
                  hoverLabel="Book a chat"
                  onClick={() => onNavigate('/contact')}
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work With Me — Gen Z Value Breakdown (replaces the 6 emotion stickers) */}
      <section className="section-container py-16 md:py-28 border-b border-ui bg-background">
        <div className="flex flex-col gap-10 md:gap-14">
          <div className="flex flex-col gap-4 max-w-4xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
              Work with me · No cap
            </span>
            <h2 className="type-h2">
              <span className="text-accent-foreground">What you actually get </span>
              <span className="text-foreground">when we lock in together.</span>
            </h2>
            <p className="text-base-regular text-muted-foreground max-w-2xl leading-[1.8]">
              Low-ego execution, high-trust vibes, and zero messy handoffs. Whether it&apos;s
              guiding students from first enquiry to enrolment or keeping your ops tight —
              I show up, read the room, and actually get it done.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-ui">
            {WORK_WITH_ME_PERKS.map((perk) => (
              <div
                key={perk.tag}
                className="border-r border-b border-ui p-6 md:p-8 flex flex-col justify-between gap-6 bg-background"
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  {perk.tag}
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="type-h3 text-xl md:text-2xl">{perk.title}</h3>
                  <p className="text-sm md:text-base font-mono text-muted-foreground leading-relaxed">
                    {perk.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <RollingButton
              label="Work with me"
              hoverLabel="Slide into my inbox"
              onClick={() => onNavigate('/contact')}
              size="md"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
