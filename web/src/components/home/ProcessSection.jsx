import { motion } from 'framer-motion';
import { CalendarCheck, ClipboardCheck, ShieldCheck, Sparkles } from 'lucide-react';
import { Reveal } from '../ui/Reveal.jsx';

const STEPS = [
  {
    icon: CalendarCheck,
    title: 'Book a Survey',
    description: 'Share your details online or over a call and our team schedules a free site visit.',
  },
  {
    icon: ClipboardCheck,
    title: 'Inspection',
    description: 'Our experts thoroughly assess your property to identify pest issues and risk areas.',
  },
  {
    icon: ShieldCheck,
    title: 'Treatment',
    description: 'We use advanced methods and government-approved products for safe, lasting results.',
  },
  {
    icon: Sparkles,
    title: 'Follow-up & Prevention',
    description: 'Ongoing support, inspections and advice to help you stay pest-free all year round.',
  },
];

export function ProcessSection() {
  return (
    <div className="relative">
      {/* Connecting line behind the steps — horizontal on desktop, vertical on mobile */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-9 hidden h-0.5 w-[calc(100%-8rem)] origin-left -translate-x-1/2 bg-gradient-to-r from-brand-orange via-brand-blue to-brand-orange opacity-30 sm:block"
      />
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-9 top-0 block h-full w-0.5 origin-top bg-gradient-to-b from-brand-orange via-brand-blue to-brand-orange opacity-30 sm:hidden"
      />

      <div className="grid gap-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <Reveal
            key={step.title}
            variant="down"
            delay={i * 0.12}
            className="relative flex items-start gap-4 sm:flex-col sm:items-center sm:text-center"
          >
            <div className="relative z-10 flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-lg">
              <step.icon className="h-7 w-7" />
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white shadow-md">
                {i + 1}
              </span>
            </div>
            <div className="pt-1 sm:pt-3">
              <h3 className="font-heading text-lg font-bold text-brand-blue-dark">{step.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
