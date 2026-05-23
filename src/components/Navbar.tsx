import React, { useState, useEffect } from 'react';
import { Bot, Menu, X, Terminal } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Certifications & Awards', href: '#certifications' },
    { name: 'Portfolio', href: '#portfolio' },
  ];

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/90 dark:bg-surface/90 backdrop-blur-md border-b border-surface-variant/40 shadow-[0_0_20px_rgba(0,229,255,0.15)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="flex justify-between items-center px-margin-mobile lg:px-gutter max-w-container-max mx-auto">
        {/* Brand Logo */}
        <a href="#about" className="flex items-center gap-2 group">
          <div className="p-1 px-2 rounded bg-primary-container/10 border border-primary-container/30 group-hover:bg-primary-container/20 transition-all duration-300">
            <Bot className="w-6 h-6 text-primary-container" />
          </div>
          <span className="font-display font-bold text-xl lg:text-2xl text-primary bg-gradient-to-r from-primary-container to-primary bg-clip-text text-transparent tracking-tight">
            My robot Sirius
          </span>
          <span className="ml-1 text-[9px] font-mono border border-primary/40 px-1 rounded text-primary-container self-center animate-pulse">
            HUD v1.02
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              activeSection === item.href.substring(1) ||
              (item.href === '#about' && activeSection === '');

            return (
              <a
                key={item.name}
                href={item.href}
                className={`px-4 py-1.5 rounded-md font-sans text-sm tracking-wide transition-all duration-300 relative group`}
              >
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive
                      ? 'text-surface-container-lowest font-medium'
                      : 'text-on-surface-variant group-hover:text-primary-container'
                  }`}
                >
                  {item.name}
                </span>
                {isActive ? (
                  <span className="absolute inset-0 bg-primary-container rounded-md layout-id-active" />
                ) : (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded bg-surface-container/60 border border-surface-variant text-primary-container focus:outline-none hover:bg-surface-variant/30 transition-all duration-300"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-[100%] left-0 w-full bg-surface-container-high/95 backdrop-blur-md border-b border-surface-variant/40 py-4 px-margin-mobile flex flex-col gap-3 shadow-2xl transition-all duration-300">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2 rounded font-sans text-sm transition-all duration-300 ${
                    isActive
                      ? 'bg-primary-container/20 text-primary-container font-medium border-l-2 border-primary-container'
                      : 'text-on-surface-variant hover:text-primary-container hover:bg-surface-variant/20'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
