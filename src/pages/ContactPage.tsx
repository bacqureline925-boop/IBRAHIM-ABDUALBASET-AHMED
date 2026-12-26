import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, RESUME_URL } from '../data/portfolioData';
import { RollingButton } from '../components/RollingButton';

const EASE = [0.22, 1, 0.36, 1] as const;

const CHANNELS = [
  {
    label: 'Email',
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    label: 'WhatsApp',
    value: CONTACT_INFO.phone,
    href: CONTACT_INFO.whatsappUrl,
  },
  {
    label: 'Location',
    value: `${CONTACT_INFO.location} (UTC+7)`,
    href: `https://maps.google.com/?q=Banyumas,Indonesia`,
  },
  {
    label: 'Resume PDF',
    value: 'Ibrahim Abdualbaset — Full CV',
    href: RESUME_URL,
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Fill out all three fields so I know how to reply.');
      return;
    }
    setError(null);
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    }, 650);
  };

  return (
    <main className="w-full min-h-screen pt-32 md:pt-44">
      {/* Mixed Muted / Solid Heading matching quang.studio /contact */}
      <section className="section-container pb-12 md:pb-16 border-b border-ui">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="type-h2 max-w-5xl"
        >
          <span className="text-accent-foreground">Drop me a line, a brief, </span>
          <span className="text-foreground">or a meme.</span>
          <span className="text-accent-foreground"> I respond to </span>
          <span className="text-foreground">all three.</span>
        </motion.h1>
      </section>

      {/* 2-Column Dashed Grid (Find me here + Send a message) */}
      <section className="w-full border-b border-ui bg-background">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Channels */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-ui flex flex-col">
            <div className="border-b border-ui px-5 py-6 md:px-10 md:py-8 lg:px-14 lg:py-12">
              <h2 className="type-h3">Find me here</h2>
            </div>

            <div className="flex flex-col px-5 py-6 md:px-10 md:py-10 lg:px-14 lg:py-14 divide-y divide-dashed divide-border">
              {CHANNELS.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group hover:translate-x-1 transition-transform duration-200"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                      {ch.label}
                    </p>
                    <p className="text-base-bold text-foreground mt-1 break-all sm:break-normal">
                      {ch.value}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="md:col-span-7 flex flex-col">
            <div className="border-b border-ui px-5 py-6 md:px-10 md:py-8 lg:px-14 lg:py-12">
              <h2 className="type-h3">Send a message</h2>
            </div>

            <div className="px-5 py-8 md:px-10 md:py-10 lg:px-14 lg:py-14">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-xl" noValidate>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-mono font-bold uppercase text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="What should I call you?"
                    className="w-full px-4 py-3 rounded-xs border border-border bg-background text-foreground font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-mono font-bold uppercase text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xs border border-border bg-background text-foreground font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono font-bold uppercase text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Role, consulting brief, workshop idea, or just say salam..."
                    className="w-full px-4 py-3 rounded-xs border border-border bg-background text-foreground font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                  />
                </div>

                {error && (
                  <p className="text-xs font-mono font-bold text-destructive" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                  <RollingButton
                    type="submit"
                    variant="solid"
                    size="lg"
                    disabled={status === 'loading'}
                    label={status === 'loading' ? 'SENDING...' : 'SEND IT →'}
                    hoverLabel="GOOD CHOICE"
                  />

                  {status === 'success' && (
                    <motion.p
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-flex items-center gap-2 text-sm-medium font-mono font-bold text-foreground"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Message locked in — I&apos;ll reply soon.
                    </motion.p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
