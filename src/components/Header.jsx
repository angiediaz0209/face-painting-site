import { useState, useEffect } from 'react';
import { PaletteIcon } from './Icons';

const navLinks = [
  { label: 'Work', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

function NavLink({ link }) {
  return (
    <a
      href={link.href}
      className="font-body text-[13px] font-semibold uppercase tracking-[0.08em] text-berry/85 hover:text-brand-deep transition-colors"
    >
      {link.label}
    </a>
  );
}

export default function Header({ onGetQuote }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Logo left, links centred, Book now right. Over the hero the bar is part of the paper ground; past it, it condenses
  // and picks up an edge so it reads as a bar floating over the page.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`bg-paper/95 backdrop-blur-md sticky top-0 z-40 transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_rgba(51,21,43,0.08),0_8px_24px_-12px_rgba(51,21,43,0.25)]' : ''
      }`}
    >
      <nav
        className={`max-w-7xl mx-auto px-5 sm:px-8 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6 transition-[height] duration-300 ease-out ${
          scrolled ? 'h-16 lg:h-20' : 'h-20 lg:h-24'
        }`}
      >
        <a href="#" className="flex items-center gap-2.5 lg:gap-3 shrink-0 text-berry">
          <PaletteIcon
            className={`text-berry transition-all duration-300 ${scrolled ? 'w-6 h-6 lg:w-8 lg:h-8' : 'w-7 h-7 lg:w-10 lg:h-10'}`}
          />
          <span className="font-display font-bold text-lg lg:text-xl leading-[1.05]">
            Face Painting
            <br className="hidden lg:block" />
            <span className="lg:hidden"> </span>California
          </span>
        </a>

        <div className="hidden lg:flex items-center justify-center gap-9">
          {navLinks.map((link) => <NavLink key={link.href} link={link} />)}
        </div>

        <div className="flex items-center justify-end">
          <button
            onClick={onGetQuote}
            className="hidden lg:inline-flex btn !rounded-full !px-7 !py-3 !text-[13px] uppercase tracking-[0.08em] bg-brand text-white hover:bg-brand-dark shadow-lift"
          >
            Book now
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden flex flex-col gap-[5px] p-2.5 -mr-2.5"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span className={`block w-5 h-[1.5px] bg-berry transition-all ${isMenuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-berry transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-berry transition-all ${isMenuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden bg-paper border-t border-berry/10 px-5 py-4 animate-menu-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block font-body font-medium text-berry/85 py-3 border-b border-berry/10"
            >
              {link.label}
            </a>
          ))}
          <a href="tel:4159919374" className="block font-body font-semibold text-berry py-3 border-b border-berry/10">
            415-991-9374
          </a>
          <button
            onClick={() => { setIsMenuOpen(false); onGetQuote(); }}
            className="btn w-full mt-4 !rounded-full bg-brand text-white hover:bg-brand-dark"
          >
            Book now
          </button>
        </div>
      )}
    </header>
  );
}
