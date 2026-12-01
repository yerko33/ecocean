import type {ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';

type ButtonVariant = 'green' | 'light' | 'amber' | 'white-to-green' | 'green-to-white';

interface GreenrayButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  icon?: ReactNode;
  type?: 'button' | 'submit';
}

const VARIANT_CLASSES: Record<ButtonVariant, {base: string; hover: string}> = {
  green: {
    base: 'bg-[#00814c] text-white',
    hover: 'bg-[#00140c] text-white',
  },
  light: {
    base: 'bg-[#f2f2f2] text-[#00140c]',
    hover: 'bg-[#00814c] text-white',
  },
  amber: {
    base: 'bg-white text-[#006b3f]',
    hover: 'bg-[#f5ad11] text-[#00140c]',
  },
  'white-to-green': {
    base: 'bg-white text-[#00140c]',
    hover: 'bg-[#00814c] text-white',
  },
  'green-to-white': {
    base: 'bg-[#00814c] text-white',
    hover: 'bg-white text-[#00140c]',
  },
};

export function GreenrayButton({
  label,
  onClick,
  href,
  variant = 'green',
  className = '',
  icon,
  type = 'button',
}: GreenrayButtonProps) {
  const colors = VARIANT_CLASSES[variant];
  const inner = (
    <span className="gr-btn-track w-full">
      <span
        className={`gr-btn-face w-full px-6 py-3.5 min-h-[46px] text-sm font-medium rounded-full ${colors.base}`}
      >
        <span>{label}</span>
        {icon}
      </span>
      <span
        aria-hidden="true"
        className={`gr-btn-face-hover w-full px-6 py-3.5 min-h-[46px] text-sm font-medium rounded-full ${colors.hover}`}
      >
        <span>{label}</span>
        {icon}
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`gr-btn cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] focus-visible:ring-offset-2 ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`gr-btn cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] focus-visible:ring-offset-2 ${className}`}
    >
      {inner}
    </button>
  );
}

interface RollingLinkProps {
  label: string;
  href: string;
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

export function RollingLink({
  label,
  href,
  className = '',
  onClick,
  target,
  rel,
}: RollingLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      className={`gr-roll-link whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] rounded-sm ${className}`}
    >
      <span className="gr-roll-link-inner">
        <span>{label}</span>
        <span aria-hidden="true" className="text-[#f5ad11]">
          {label}
        </span>
      </span>
    </a>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealBlock({children, delay = 0, className = ''}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 26}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.65, delay, ease: [0.16, 1, 0.3, 1]}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
