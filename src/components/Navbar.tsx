import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Vehicles', href: '/vehicles' },
    { name: 'Energy', href: '/energy' },
    { name: 'Charging', href: '/charging' },
    { name: 'Discover', href: '/discover' },
    { name: 'Shop', href: '/shop' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out p-8',
        scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'
      )}
    >
      <div className="w-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="relative z-50 group">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl font-bold tracking-[0.2em] uppercase text-white">
              Tesla
            </span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:opacity-60 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:opacity-60 transition-opacity">
            Shop
          </button>
          <button className="text-[11px] font-medium tracking-[0.2em] uppercase text-white hover:opacity-60 transition-opacity">
            Account
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute top-0 left-0 right-0 h-screen bg-black/95 backdrop-blur-3xl pt-24 px-6 flex flex-col"
          >
            <div className="flex flex-col gap-8 text-center mt-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-2xl font-light tracking-widest uppercase text-white hover:text-white/70 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
