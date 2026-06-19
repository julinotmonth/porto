import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, ArrowRight } from 'lucide-react';
import data from '../data/portfolio';

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const contactItems = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: data.contact.email,
    href: `mailto:${data.contact.email}`,
  },
  {
    icon: Linkedin,
    label: 'LINKEDIN',
    value: data.contact.linkedin,
    href: `https://${data.contact.linkedin}`,
  },
  {
    icon: Github,
    label: 'GITHUB',
    value: data.contact.github,
    href: `https://${data.contact.github}`,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{ background: '#111111' }}
    >
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: '#F5A623', opacity: 0.3 }} />

      {/* Decorative number */}
      <span
        className="section-num"
        style={{ top: '-20px', left: '-20px', opacity: 0.03 }}
      >
        04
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
          04 / Let's Connect
        </motion.p>

        {/* Headline */}
        <motion.h2
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-syne font-extrabold text-text mb-16 leading-tight"
          style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
        >
          Got a project?
          <br />
          <span className="text-accent">Let's talk.</span>
        </motion.h2>

        {/* Availability badge */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="relative inline-flex">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 block relative z-10" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 absolute inset-0 animate-ping opacity-60" />
          </span>
          <span className="font-mono text-sm text-muted">
            Currently open to{' '}
            <span className="text-text">internship / full-time</span> opportunities
          </span>
        </motion.div>

        {/* Contact rows */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="border-t border-border"
        >
          {contactItems.map((item) => (
            <motion.a
              key={item.label}
              variants={fadeUpVariant}
              href={item.href}
              target={item.label !== 'EMAIL' ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="contact-row flex items-center justify-between gap-6 py-6 border-b border-border group"
            >
              <div className="flex items-center gap-5">
                <item.icon
                  size={20}
                  className="text-muted group-hover:text-accent transition-colors duration-200 flex-shrink-0"
                />
                <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
                  <span className="font-mono text-xs text-muted tracking-widest min-w-[80px]">
                    {item.label}
                  </span>
                  <span className="font-dm text-text text-base group-hover:text-accent transition-colors duration-200">
                    {item.value}
                  </span>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="text-muted group-hover:text-accent group-hover:translate-x-2 transition-all duration-200 flex-shrink-0"
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="font-mono text-xs text-muted mt-12 opacity-50"
        >
          {'/* Response time: usually within 24 hours */'}
        </motion.p>
      </div>
    </section>
  );
}
