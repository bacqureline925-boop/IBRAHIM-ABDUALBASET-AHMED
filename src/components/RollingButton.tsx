import { useState } from 'react';
import { motion } from 'framer-motion';

interface RollingButtonProps {
  label: string;
  hoverLabel?: string;
  onClick?: () => void;
  href?: string;
  download?: boolean;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'solid' | 'outline' | 'inverted';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function RollingButton({
  label,
  hoverLabel,
  onClick,
  href,
  download,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ariaLabel,
}: RollingButtonProps) {
  const [hovered, setHovered] = useState(false);
  const alt = hoverLabel ?? label;

  const sizeClasses = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 md:h-11 px-4 md:px-5 text-xs md:text-sm',
    lg: 'h-12 md:h-14 px-6 md:px-8 text-sm md:text-base',
  }[size];

  const variantClasses = {
    primary:
      'bg-primary text-primary-foreground border-border hover:bg-foreground hover:text-background',
    solid:
      'bg-foreground text-background border-foreground hover:bg-primary hover:text-primary-foreground hover:border-border',
    outline:
      'bg-background text-foreground border-border hover:bg-primary hover:text-primary-foreground',
    inverted:
      'bg-background text-foreground border-border hover:bg-primary hover:text-primary-foreground',
  }[variant];

  const baseClass = `relative inline-flex cursor-pointer items-center justify-center rounded-xs border font-mono font-bold tracking-tight whitespace-nowrap shrink-0 overflow-hidden transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`;

  const inner = (
    <span className="relative block h-[1.25em] leading-[1.25em] overflow-hidden">
      <motion.span
        className="block"
        animate={{ y: hovered ? '-100%' : '0%' }}
        transition={{ duration: 0.28, ease: EASE }}
      >
        {label}
      </motion.span>
      <motion.span
        className="block absolute left-0 top-full w-full text-center"
        animate={{ y: hovered ? '-100%' : '0%' }}
        transition={{ duration: 0.28, ease: EASE }}
        aria-hidden="true"
      >
        {alt}
      </motion.span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={href.startsWith('http') || download ? '_blank' : undefined}
        rel={href.startsWith('http') || download ? 'noopener noreferrer' : undefined}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={baseClass}
        aria-label={ariaLabel ?? label}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={baseClass}
      aria-label={ariaLabel ?? label}
    >
      {inner}
    </button>
  );
}
