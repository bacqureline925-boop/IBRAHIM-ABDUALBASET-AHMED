import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, BookOpen, Moon, Coffee } from 'lucide-react';

type StatusKey = 'working' | 'campus' | 'studying' | 'sleep';

const STATUS_META: Record<
  StatusKey,
  { label: string; until: string; note: string; icon: typeof Briefcase }
> = {
  working: {
    label: 'Ibrahim is working',
    until: 'Until 6PM WIB',
    note: 'Handling bilingual enquiries & ops tasks.',
    icon: Briefcase,
  },
  campus: {
    label: 'Ibrahim at campus',
    until: 'Until 8PM WIB',
    note: 'Finance & Accounting @ UMP Purwokerto.',
    icon: BookOpen,
  },
  studying: {
    label: 'Ibrahim is chilling',
    until: 'Until 10PM WIB',
    note: 'Reading, tea & prepping next workshops.',
    icon: Coffee,
  },
  sleep: {
    label: 'Ibrahim is sleeping',
    until: 'Until 8AM WIB',
    note: 'Offline in Banyumas — back online morning WIB.',
    icon: Moon,
  },
};

function getWibStatus(): { key: StatusKey; timeLabel: string } {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const wib = new Date(utcMs + 7 * 3600000);
  const mins = wib.getHours() * 60 + wib.getMinutes();
  const hh = wib.getHours().toString().padStart(2, '0');
  const mm = wib.getMinutes().toString().padStart(2, '0');

  let key: StatusKey = 'working';
  if (mins >= 1320 || mins < 480) key = 'sleep';
  else if (mins < 1080) key = 'working';
  else if (mins < 1200) key = 'campus';
  else key = 'studying';

  return { key, timeLabel: `${hh}:${mm} WIB` };
}

export function StatusWidget() {
  const [status, setStatus] = useState(getWibStatus);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getWibStatus()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const meta = STATUS_META[status.key];
  const Icon = meta.icon;

  return (
    <div className="fixed right-3 bottom-3 lg:right-auto lg:left-4 lg:bottom-5 z-30">
      <motion.button
        type="button"
        layout
        onClick={() => setExpanded((prev) => !prev)}
        className="flex flex-col items-start rounded-xs border border-border bg-background/95 backdrop-blur-md text-foreground px-3 py-2 shadow-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={expanded}
        aria-label="Toggle live Banyumas availability schedule"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex items-center justify-center w-6 h-6 rounded-xs bg-primary text-black border border-black/15 shrink-0">
            <Icon className="w-3.5 h-3.5" />
          </span>
          <div className="flex flex-col items-start text-left leading-tight">
            <span className="text-[10px] font-mono opacity-65 tabular-nums whitespace-nowrap">
              {meta.until} · {status.timeLabel}
            </span>
            <span className="text-xs font-mono font-bold whitespace-nowrap">
              {meta.label}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden w-full"
            >
              <div className="pt-2 mt-2 border-t border-ui text-[11px] font-mono leading-relaxed text-left max-w-[230px]">
                <p>{meta.note}</p>
                <p className="mt-1 opacity-70">Banyumas, Indonesia (UTC+7)</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
