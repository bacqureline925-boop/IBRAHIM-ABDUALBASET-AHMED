import { motion } from 'framer-motion';
import { Mail, Phone, FileText } from 'lucide-react';
import { CONTACT_INFO, RESUME_URL, RoutePath } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8A8.5 8.5 0 1 1 8.4 20.1L3 21z" />
      <path d="M9.4 8.9c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c-.1.1-.2.3-.1.5.3.6.9 1.3 1.5 1.7.2.1.4.1.5-.1l.6-.7c.2-.2.5-.2.7-.1l1.5.7c.2.1.4.3.4.5 0 .4-.2 1.1-.8 1.5-.5.3-1.2.4-2.1.1-1.3-.4-2.8-1.5-3.9-2.8-.9-1.1-1.6-2.4-1.5-3.4 0-.4.2-.7.4-1z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    key: 'email',
    label: 'Email Ibrahim',
    shortLabel: 'Email',
    href: `mailto:${CONTACT_INFO.email}`,
    external: false,
    icon: Mail,
  },
  {
    key: 'whatsapp',
    label: 'Message Ibrahim on WhatsApp',
    shortLabel: 'WhatsApp',
    href: CONTACT_INFO.whatsappUrl,
    external: true,
    icon: WhatsAppIcon,
  },
  {
    key: 'phone',
    label: 'Call Ibrahim',
    shortLabel: 'Call',
    href: `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`,
    external: false,
    icon: Phone,
  },
  {
    key: 'resume',
    label: 'Download Ibrahim Resume PDF',
    shortLabel: 'Resume',
    href: RESUME_URL,
    external: true,
    icon: FileText,
  },
] as const;

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      className="relative flex flex-col w-full overflow-hidden bg-background text-foreground border-t border-ui"
      style={{ height: '100dvh' }}
    >
      <div className="relative z-10 pt-16 px-4 pb-8 md:p-8 lg:p-14 flex flex-col justify-between flex-1">
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="type-h2 text-left text-foreground">
              YOU REACHED THE FOOTER.
              <br />
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="type-h2 cursor-pointer bg-transparent border-none p-0 underline-offset-4 hover:underline text-left text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
              >
                WHEN WILL YOU REACH ME?
              </button>
            </h2>
          </motion.div>

          <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-4 md:gap-5"
            >
              {(['/', '/about', '/work', '/contact'] as RoutePath[]).map((route, i) => {
                const label =
                  route === '/'
                    ? 'Home'
                    : route.slice(1).charAt(0).toUpperCase() + route.slice(2);
                return (
                  <span key={route} className="inline-flex items-center gap-4 md:gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(route)}
                      className="text-base-bold cursor-pointer hover:underline underline-offset-4 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                    >
                      {label}
                    </button>
                    {i < 3 && (
                      <span className="text-base-bold text-muted-foreground" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>

            {/* Clean social / contact icon buttons */}
            <div className="flex flex-wrap items-center gap-3" aria-label="Contact and social links">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="group inline-flex items-center gap-2.5 h-11 px-3.5 border border-dashed border-border bg-background text-foreground hover:bg-primary hover:text-black hover:border-foreground transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xs"
                  >
                    <Icon className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap">
                      {item.shortLabel}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-ui flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
          <span>© {new Date().getFullYear()} Ibrahim</span>
          <span>Banyumas, Indonesia · Arabic &amp; English</span>
        </div>
      </div>
    </footer>
  );
}
