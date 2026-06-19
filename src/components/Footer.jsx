import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative border-t border-border py-8"
      style={{ background: '#0A0A0A' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <p className="font-mono text-xs text-muted">
          © 2026 Akhmad Jazuli AL Faris —{' '}
          <span className="text-muted opacity-70">
            Built with caffeine & curiosity ☕
          </span>
        </p>

        {/* Back to top */}
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              className="flex items-center gap-2 font-mono text-xs text-muted hover:text-accent transition-colors duration-200 group"
              aria-label="Back to top"
            >
              <span className="hidden sm:inline">back to top</span>
              <ArrowUp
                size={14}
                className="group-hover:-translate-y-1 transition-transform duration-200"
              />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </footer>
  );
}
