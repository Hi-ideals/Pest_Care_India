import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Award, Users, MapPinned, Wrench } from 'lucide-react';

const ICONS = [Award, Users, MapPinned, Wrench];

function AnimatedValue({ value }) {
  const match = String(value).match(/^([\d,]+)(.*)$/);
  const numeric = match ? Number(match[1].replace(/,/g, '')) : null;
  const suffix = match ? match[2] : '';
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(numeric === null ? value : '0');

  useEffect(() => {
    if (!inView || numeric === null) return;
    const controls = animate(0, numeric, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString('en-IN')),
    });
    return () => controls.stop();
  }, [inView, numeric]);

  return (
    <p ref={ref} className="font-heading text-3xl font-extrabold sm:text-4xl">
      {display}
      {suffix}
    </p>
  );
}

export function StatsSection({ stats = [] }) {
  if (stats.length === 0) return null;

  return (
    <section className="relative bg-gradient-to-r from-brand-blue-dark to-brand-blue py-12 text-white">
      <div className="container-px grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Icon className="h-6 w-6 text-brand-orange" />
              </span>
              <AnimatedValue value={stat.value} />
              <p className="mt-1 text-sm text-blue-100">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
