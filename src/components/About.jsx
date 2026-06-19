import { motion } from 'framer-motion';
import data from '../data/portfolio';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const facts = [
  { label: 'UNIVERSITY', value: data.about.facts.university },
  { label: 'DEGREE', value: data.about.facts.degree },
  { label: 'YEAR', value: data.about.facts.year },
  { label: 'LOCATION', value: data.about.facts.location },
  { label: 'STATUS', value: null, isStatus: true },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Decorative big number */}
      <span
        className="section-num"
        style={{ top: '-20px', right: '-20px', opacity: 0.04 }}
      >
        01
      </span>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono text-xs text-accent tracking-widest uppercase mb-12"
        >
          01 / About
        </motion.p>

        {/* Divider comment */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono text-muted text-sm mb-12 opacity-50"
        >
          {'/* ———————————————————————————————————————— */'}
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
        >
          {/* Left: Statement */}
          <motion.div variants={fadeUpVariant}>
            <p
              className="font-dm text-text leading-relaxed"
              style={{ fontSize: 'clamp(18px, 2.2vw, 26px)' }}
            >
              {data.about.statement}
            </p>

            <div className="mt-10 flex items-center gap-3">
              <div
                className="w-10 h-px"
                style={{ background: '#F5A623' }}
              />
              <span className="font-mono text-xs text-muted tracking-widest uppercase">
                CS Student — Class of {data.about.facts.year}
              </span>
            </div>
          </motion.div>

          {/* Right: Facts */}
          <motion.div
            variants={fadeUpVariant}
            className="border border-border p-8 relative"
            style={{ background: '#111111' }}
          >
            {/* Top accent corner */}
            <div
              className="absolute top-0 left-0 w-6 h-6"
              style={{ borderTop: '2px solid #F5A623', borderLeft: '2px solid #F5A623' }}
            />
            <div
              className="absolute bottom-0 right-0 w-6 h-6"
              style={{ borderBottom: '2px solid #F5A623', borderRight: '2px solid #F5A623' }}
            />

            <ul className="space-y-5">
              {facts.map((fact) => (
                <li
                  key={fact.label}
                  className="flex items-start justify-between gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-muted tracking-widest flex-shrink-0">
                    {fact.label}
                  </span>
                  {fact.isStatus ? (
                    <div className="flex items-center gap-2">
                      <span className="relative inline-flex">
                        <span
                          className="w-2 h-2 rounded-full bg-green-500 block relative z-10"
                        />
                        <span
                          className="w-2 h-2 rounded-full bg-green-500 absolute inset-0 animate-ping opacity-75"
                        />
                      </span>
                      <span className="font-dm text-sm text-accent font-medium">
                        {data.about.facts.status}
                      </span>
                    </div>
                  ) : (
                    <span className="font-dm text-sm text-text text-right">
                      {fact.value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
