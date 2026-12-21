import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa';

const NAV_OFFSET = 96; // height of the fixed navbar + a little breathing room

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const [showButton, setShowButton] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // On page change: jump to the #section if the link has one, otherwise to the top.
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Wait a moment for the new page to render before looking for the section
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 400);
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(height > 0 ? (winScroll / height) * 100 : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      {/* Back-to-top button — sits ABOVE the WhatsApp button, not on top of it */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            className="fixed bottom-28 right-8 z-50 group cursor-pointer w-12 h-12"
            aria-label="Back to top"
          >
            <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="none" stroke="#e2e8f0" strokeWidth="2" className="opacity-40" />
              <circle
                cx="24" cy="24" r="22" fill="none" stroke="#22C55E" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - scrollProgress / 100)}
              />
            </svg>
            <div className="relative w-12 h-12 bg-secondary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary transition-colors duration-300">
              <FaArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </div>
            <span className="hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-secondary text-white text-sm py-1 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              Back to top
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Reading-progress bar — above the navbar so it is actually visible */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-light z-[110] origin-left pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />
    </>
  );
};

export default ScrollToTop;
