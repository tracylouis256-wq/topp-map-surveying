import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { HAS_PLOTTED_PROJECTS } from '../../utils/projects';

// "Project Map" only appears once at least one project has coordinates,
// so visitors are never sent to an empty page.
const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  ...(HAS_PLOTTED_PROJECTS ? [{ name: 'Project Map', path: '/project-map' }] : []),
];

const CTA = { name: 'Get a Quote', path: '/request-survey' };

const Logo = () => (
  <Link to="/" className="flex items-center group" aria-label="MapRivo Survey Consult — home">
    <div className="flex items-baseline">
      <span className="text-2xl sm:text-3xl font-black tracking-tight text-white">Map</span>
      <span className="text-2xl sm:text-3xl font-black ml-0.5 text-primary-brand">Rivo</span>
    </div>
    <div className="ml-3 flex flex-col">
      <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-white/80">Survey</span>
      <span className="text-[10px] font-medium tracking-[0.3em] uppercase leading-tight text-white/80">Consult</span>
    </div>
  </Link>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${
        scrolled ? 'bg-secondary/95 backdrop-blur-md shadow-lg' : 'bg-secondary'
      }`}
    >
      <div className="container-custom">
        {/* Fixed 80px bar height — pages use pt-20 (80px) so there is no gap */}
        <div className="flex justify-between items-center h-20">
          <Logo />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? 'page' : undefined}
                className={`relative px-4 py-2 font-medium text-sm tracking-wide transition-colors duration-300 group hover:text-primary-light ${
                  isActive(link.path) ? 'text-white' : 'text-white/85'
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary-light transition-all duration-300 group-hover:w-2/3 ${
                    isActive(link.path) ? 'w-2/3' : 'w-0'
                  }`}
                />
              </Link>
            ))}
            <Link
              to={CTA.path}
              aria-current={isActive(CTA.path) ? 'page' : undefined}
              className="ml-3 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg shadow-md hover:bg-green-700 hover:shadow-lg transition-all duration-300"
            >
              {CTA.name}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-11 h-11 flex items-center justify-center rounded-lg transition-all duration-300 bg-white/10 text-white hover:bg-white/20"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
              className="md:hidden pb-4"
            >
              <div className="bg-secondary rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    aria-current={isActive(link.path) ? 'page' : undefined}
                    className={`flex items-center justify-between px-6 py-4 transition-colors border-b border-white/10 ${
                      isActive(link.path) ? 'text-primary-light bg-white/5 font-semibold' : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {link.name}
                    {isActive(link.path) && <span className="w-1.5 h-1.5 bg-primary-light rounded-full" />}
                  </Link>
                ))}
                <div className="p-4">
                  <Link
                    to={CTA.path}
                    className="block text-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-green-700 transition"
                  >
                    {CTA.name}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
