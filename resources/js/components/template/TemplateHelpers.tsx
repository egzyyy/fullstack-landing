import { motion } from 'motion/react';

/* ──── Shared helpers for all template pages ──── */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function Reveal({ children, className = '', delay = 0, direction = 'up' }: RevealProps) {
  const dirs = { up: { y: 30 }, down: { y: -30 }, left: { x: 30 }, right: { x: -30 } };
  return (
    <motion.div
      initial={{ opacity: 0, ...dirs[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Placeholder({ label, className = '', dark = false }: { label: string; className?: string; dark?: boolean }) {
  return (
    <div className={`border-2 border-dashed ${dark ? 'border-neutral-600 bg-neutral-800' : 'border-neutral-300 bg-neutral-50'} rounded-xl flex items-center justify-center p-4 ${className}`}>
      <span className={`text-xs font-mono uppercase tracking-wider ${dark ? 'text-neutral-400' : 'text-neutral-400'}`}>{label}</span>
    </div>
  );
}

export function SectionLabel({ number, title }: { number: number; title: string }) {
  return (
    <Reveal>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-8 h-8 rounded-full bg-black text-white text-sm font-bold flex items-center justify-center shrink-0">{number}</span>
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">Section {number} — {title}</span>
        <div className="grow h-px bg-neutral-200" />
      </div>
    </Reveal>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-black text-white py-24 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white/10 blur-[100px]"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <Reveal>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 mt-10">{title}</h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">{subtitle}</p>
        </Reveal>
      </div>
    </section>
  );
}
