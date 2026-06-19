import { motion } from 'framer-motion';
import data from '../data/portfolio';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const categoryVariant = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function TechStack() {
  return (
    <section id="stack" className="relative py-32 overflow-hidden">
      {/* Background surface */}
      <div className="absolute inset-0" style={{ background: '#0D0D0D' }} />

      {/* Decorative number */}
      <span
        className="section-num"
        style={{ bottom: '-40px', right: '-20px', opacity: 0.04 }}
      >
        03
      </span>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono text-xs text-accent tracking-widest uppercase mb-4"
        >
          03 / Tools & Technologies
        </motion.p>

        <motion.h2
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-syne font-extrabold text-text mb-16 leading-none"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
        >
          My Stack.
        </motion.h2>

        {/* Terminal block */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="border border-border"
          style={{ background: '#111111' }}
        >
          {/* Terminal header bar */}
          <div
            className="flex items-center gap-2 px-6 py-3 border-b border-border"
            style={{ background: '#0A0A0A' }}
          >
            <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
            <div className="w-3 h-3 rounded-full bg-green-500 opacity-70" />
            <span className="font-mono text-xs text-muted ml-3 tracking-wider">
              ~/stack — bash
            </span>
          </div>

          {/* Terminal content */}
          <div className="p-8 space-y-10">
            {Object.entries(data.stack).map(([category, items]) => (
              <motion.div key={category} variants={categoryVariant}>
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-muted text-sm">
                    {'// '}
                    <span className="text-accent">{category}</span>
                  </span>
                  <div className="flex-1 h-px" style={{ background: '#1D1D1D' }} />
                </div>

                {/* Command prompt row */}
                <div className="flex flex-wrap items-center gap-1 mb-1">
                  <span className="font-mono text-accent text-sm mr-2">❯</span>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item, i) => (
                      <span
                        key={item}
                        className="tech-token font-mono text-sm text-text border border-border px-3 py-1.5 inline-block"
                        style={{
                          transitionDelay: `${i * 30}ms`,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Blinking prompt at end */}
            <motion.div
              variants={categoryVariant}
              className="flex items-center gap-2 pt-4"
            >
              <span className="font-mono text-accent text-sm">❯</span>
              <span className="font-mono text-muted text-sm">_</span>
              <span className="cursor-blink font-mono text-accent text-sm">|</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
