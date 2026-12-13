import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { siteConfig } from '@/data/siteConfig';
import { IOS_EASE, IOS_SPRING } from '@/components/ui/MotionPrimitives';

const Navigation = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = siteConfig.navigation.main;

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-50 flex justify-center w-full transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_0_var(--color-border-primary)]' : ''
      }`}
    >
      <nav
        className="bg-bg-nav backdrop-blur-md w-full max-w-2xl flex justify-between items-center px-3 md:px-0 py-2"
      >
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.94 }}
          transition={IOS_SPRING}
          className="group relative flex items-center shrink-0"
        >
          <div className="w-10 h-10 rounded overflow-hidden bg-amber-300 dark:bg-blue-700 shrink-0">
            <img
              src="/WhatsApp Image 2025-09-14 at 23.20.07_86f2897e.jpg"
              alt={siteConfig.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Tooltip */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-0.5 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white text-xs rounded shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none whitespace-nowrap border border-slate-200 dark:border-zinc-700 z-50 font-instrumentsans font-semibold">
            Hi! 👋
          </span>
        </motion.a>

        {/* Desktop Links */}
        <ul
          className="hidden md:flex gap-1"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {navLinks.map((link) => (
            <li key={link.name} className="relative">
              <motion.button
                onClick={() => handleNavClick(link.href)}
                onMouseEnter={() => setHoveredLink(link.name)}
                whileTap={{ scale: 0.95 }}
                transition={IOS_SPRING}
                className="relative px-2.5 py-1 text-sm font-medium text-text-secondary hover:text-text-primary rounded-md transition-colors duration-200 font-instrumentsans cursor-pointer"
              >
                {hoveredLink === link.name && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={IOS_SPRING}
                    className="absolute inset-0 rounded-md bg-hover-tint -z-10"
                  />
                )}
                {link.name}
              </motion.button>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            transition={IOS_SPRING}
            aria-label="Toggle theme"
            className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-hover-tint transition-colors duration-200 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
                transition={{ duration: 0.2, ease: IOS_EASE }}
                className="flex items-center justify-center"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Mobile hamburger */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={IOS_SPRING}
            className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-hover-tint transition-colors duration-200 cursor-pointer"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.24, ease: IOS_EASE }}
            className="md:hidden absolute top-full left-0 right-0 bg-bg-nav backdrop-blur-md border-b border-border-primary z-40"
          >
            <ul className="flex flex-col px-4 py-3 gap-1 max-w-2xl mx-auto">
              {navLinks.map((link, idx) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03, ease: IOS_EASE }}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary rounded-md hover:bg-hover-tint active:scale-[0.98] transition-all duration-200 font-instrumentsans cursor-pointer"
                  >
                    {link.name}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;