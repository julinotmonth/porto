import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Download, ArrowRight, X, Code2, Warehouse } from 'lucide-react';
import data from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [showCVModal, setShowCVModal] = useState(false);

  const handleDownloadCV = (type) => {
    const files = {
      webdev: { url: '/CV_AKHMAD_JAZULI_AL_FARIS_WEB_DEVELOPER.pdf', name: 'CV_AKHMAD_JAZULI_AL_FARIS_WEB_DEVELOPER.pdf' },
      warehouse: { url: '/CV_AKHMAD_JAZULI_AL_FARIS_ADMIN_WAREHOUSE.pdf', name: 'CV_AKHMAD_JAZULI_AL_FARIS_ADMIN_WAREHOUSE.pdf' },
    };
    const file = files[type];
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowCVModal(false);
  };

  useEffect(() => {
    const currentRole = data.role[roleIndex];
    let timeout;

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1));
        }, 70);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setRoleIndex((prev) => (prev + 1) % data.role.length);
        setTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ height: '100svh' }}
    >
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Background subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,166,35,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          {/* Left: text */}
          <div className="flex-1 max-w-2xl">
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              custom={0.1}
              initial="hidden"
              animate="visible"
              className="font-mono text-xs text-accent tracking-widest uppercase mb-6"
            >
              ✦ Available for work
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              animate="visible"
              className="font-syne font-extrabold text-text leading-none mb-6"
              style={{ fontSize: 'clamp(52px, 9vw, 120px)' }}
            >
              Al
              <br />
              <span className="text-accent">Faris.</span>
            </motion.h1>

            {/* Role typewriter */}
            <motion.div
              variants={fadeUp}
              custom={0.35}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 mb-6 h-8"
            >
              <span className="font-mono text-muted text-sm">~/role</span>
              <span className="font-mono text-accent text-sm">❯</span>
              <span className="font-mono text-base text-text">
                {displayed}
                <span className="cursor-blink text-accent">▋</span>
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={fadeUp}
              custom={0.45}
              initial="hidden"
              animate="visible"
              className="font-dm text-muted text-lg max-w-md mb-10 leading-relaxed"
            >
              {data.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              custom={0.55}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={scrollToProjects}
                className="flex items-center gap-2 bg-accent text-black font-mono font-semibold text-sm px-6 py-3 hover:bg-amber-400 transition-colors duration-200"
              >
                View Projects <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setShowCVModal(true)}
                className="flex items-center gap-2 border border-border text-text font-mono text-sm px-6 py-3 hover:border-text transition-colors duration-200"
              >
                <Download size={16} /> Download CV
              </button>
            </motion.div>
          </div>

          {/* Right: Profile Photo with gold geometric frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="hidden md:flex items-center justify-center flex-shrink-0"
          >
            <div className="animate-float relative" style={{ width: 340, height: 340 }}>
              {/* SVG overlay decorations */}
              <svg
                width="340"
                height="340"
                viewBox="0 0 340 340"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 z-10 pointer-events-none"
              >
                {/* Dashed circle */}
                <circle
                  cx="170"
                  cy="170"
                  r="130"
                  stroke="#F5A623"
                  strokeWidth="1"
                  strokeDasharray="6 4"
                  fill="none"
                  opacity="0.35"
                />
                {/* Outer thin circle */}
                <circle
                  cx="170"
                  cy="170"
                  r="148"
                  stroke="#F5A623"
                  strokeWidth="0.8"
                  fill="none"
                  opacity="0.15"
                />
                {/* Crosshair lines */}
                <line x1="20" y1="170" x2="105" y2="170" stroke="#F5A623" strokeWidth="1" opacity="0.4" />
                <line x1="235" y1="170" x2="320" y2="170" stroke="#F5A623" strokeWidth="1" opacity="0.4" />
                <line x1="170" y1="20" x2="170" y2="105" stroke="#F5A623" strokeWidth="1" opacity="0.4" />
                <line x1="170" y1="235" x2="170" y2="320" stroke="#F5A623" strokeWidth="1" opacity="0.4" />
                {/* Corner accent squares */}
                <rect x="16" y="16" width="8" height="8" fill="#F5A623" opacity="0.5" />
                <rect x="316" y="16" width="8" height="8" fill="#F5A623" opacity="0.5" />
                <rect x="16" y="316" width="8" height="8" fill="#F5A623" opacity="0.5" />
                <rect x="316" y="316" width="8" height="8" fill="#F5A623" opacity="0.5" />
                {/* Small scattered dots */}
                <circle cx="60" cy="100" r="2" fill="#F5A623" opacity="0.4" />
                <circle cx="280" cy="100" r="2" fill="#F5A623" opacity="0.4" />
                <circle cx="100" cy="280" r="2" fill="#F5A623" opacity="0.4" />
                <circle cx="240" cy="280" r="2" fill="#F5A623" opacity="0.4" />
                {/* Center dot */}
                <circle cx="170" cy="170" r="4" fill="#F5A623" opacity="0.8" />
                {/* Label */}
                <text
                  x="220"
                  y="56"
                  fontFamily="JetBrains Mono"
                  fontSize="9"
                  fill="#F5A623"
                  opacity="0.6"
                  textAnchor="middle"
                >
                  0x2024
                </text>
              </svg>

              {/* Circular clipped photo */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid rgba(245,166,35,0.5)',
                  boxShadow: '0 0 40px rgba(245,166,35,0.1)',
                  zIndex: 5,
                }}
              >
                <img
                  src="/profile.jpg"
                  alt="Al Faris"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    filter: 'grayscale(20%) contrast(1.05)',
                  }}
                />
                {/* Subtle gold tint overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to bottom, transparent 60%, rgba(245,166,35,0.08))',
                    borderRadius: '50%',
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="font-mono text-xs tracking-widest uppercase opacity-60">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-accent" />
        </motion.div>
      </motion.div>

      {/* CV Download Modal */}
      <AnimatePresence>
        {showCVModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
            onClick={() => setShowCVModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-md border border-border p-8"
              style={{ backgroundColor: '#0f0f0f' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowCVModal(false)}
                className="absolute top-4 right-4 text-muted hover:text-text transition-colors"
              >
                <X size={18} />
              </button>
              <p className="font-mono text-xs text-accent tracking-widest uppercase mb-2">Download CV</p>
              <h3 className="font-syne font-bold text-text text-xl mb-2">Hire me for what?</h3>
              <p className="font-dm text-muted text-sm mb-8 leading-relaxed">
                Pilih bidang yang kamu minati — CV yang sesuai akan otomatis terunduh.
              </p>
              <div className="flex flex-col gap-4">
                <button
                  onClick={() => handleDownloadCV('webdev')}
                  className="group flex items-center gap-4 border border-border p-5 hover:border-accent transition-colors duration-200 text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-border group-hover:border-accent group-hover:bg-accent group-hover:text-black text-accent transition-all duration-200">
                    <Code2 size={18} />
                  </div>
                  <div>
                    <p className="font-mono font-semibold text-text text-sm group-hover:text-accent transition-colors">Web Developer</p>
                    <p className="font-dm text-muted text-xs mt-0.5">React JS, Express JS, Full Stack</p>
                  </div>
                  <Download size={14} className="ml-auto text-muted group-hover:text-accent transition-colors" />
                </button>
                <button
                  onClick={() => handleDownloadCV('warehouse')}
                  className="group flex items-center gap-4 border border-border p-5 hover:border-accent transition-colors duration-200 text-left"
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-border group-hover:border-accent group-hover:bg-accent group-hover:text-black text-accent transition-all duration-200">
                    <Warehouse size={18} />
                  </div>
                  <div>
                    <p className="font-mono font-semibold text-text text-sm group-hover:text-accent transition-colors">Warehouse / Inventory</p>
                    <p className="font-dm text-muted text-xs mt-0.5">FIFO/FEFO, Stock Opname, Admin</p>
                  </div>
                  <Download size={14} className="ml-auto text-muted group-hover:text-accent transition-colors" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
