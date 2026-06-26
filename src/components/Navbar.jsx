import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';
import LanguageSwitcher from './LanguageSwitcher';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useScrolled } from '../hooks/useScrolled';

const navLinks = [
  { key: 'home', href: '#home', sectionId: 'home' },
  { key: 'collection', href: '#collection', sectionId: 'collection' },
  { key: 'about', href: '#about', sectionId: 'about' },
  { key: 'followUs', href: '#follow', sectionId: 'follow' },
];

function CartButton({ onClick, totalItems, badgePulse, label, compact }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative border border-shazar-mocha/30 text-shazar-cream transition-all hover:border-shazar-gold/40 hover:bg-shazar-coffee/30 active:scale-95 ${compact ? 'p-2' : 'p-2.5'}`}
      aria-label={label}
    >
      <svg className={compact ? 'h-5 w-5' : 'h-5 w-5'} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
      {totalItems > 0 && (
        <span
          className={`absolute -top-1.5 -end-1.5 flex items-center justify-center bg-shazar-gold font-semibold text-shazar-black ${compact ? 'h-4 w-4 text-[9px]' : 'h-5 w-5 text-[10px]'} ${badgePulse ? 'animate-badge-bounce' : ''}`}
        >
          {totalItems}
        </span>
      )}
    </button>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const { totalItems, setIsOpen, badgePulse } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const activeSection = useScrollSpy(navLinks.map((l) => l.sectionId));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-shazar-mocha/30 bg-shazar-black/95 py-3 shadow-lg shadow-shazar-black/50 backdrop-blur-xl'
          : 'border-shazar-mocha/15 glass-panel py-4'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group font-serif text-xl font-semibold tracking-[0.25em] text-shazar-beige sm:text-2xl"
        >
          <span className="transition-colors group-hover:text-shazar-gold">SHAZAR</span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map(({ key, href, sectionId }) => {
            const isActive = activeSection === sectionId;
            return (
              <li key={key}>
                <a
                  href={href}
                  className={`relative text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    isActive ? 'text-shazar-gold' : 'text-shazar-cream/65 hover:text-shazar-beige'
                  } after:absolute after:-bottom-1 after:start-0 after:h-px after:bg-shazar-gold after:transition-all ${
                    isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  }`}
                >
                  {t.nav[key]}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <CartButton
            onClick={() => setIsOpen(true)}
            totalItems={totalItems}
            badgePulse={badgePulse}
            label={t.nav.cart}
          />
          <a href="#collection" className="btn-primary !px-5 !py-2.5 !text-[10px]">
            {t.nav.shopNow}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <CartButton
            onClick={() => setIsOpen(true)}
            totalItems={totalItems}
            badgePulse={badgePulse}
            label={t.nav.cart}
            compact
          />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="border border-shazar-mocha/30 p-2 text-shazar-cream transition-all active:scale-95"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-shazar-mocha/20 bg-shazar-black/95 transition-all duration-300 md:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <ul className="flex flex-col px-4 py-2">
          {navLinks.map(({ key, href, sectionId }) => (
            <li key={key}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`block border-b border-shazar-mocha/10 py-4 text-[11px] tracking-[0.2em] uppercase transition-colors ${
                  activeSection === sectionId ? 'text-shazar-gold' : 'text-shazar-cream/70 hover:text-shazar-beige'
                }`}
              >
                {t.nav[key]}
              </a>
            </li>
          ))}
          <li className="py-4">
            <a
              href="#collection"
              onClick={() => setMenuOpen(false)}
              className="btn-primary w-full"
            >
              {t.nav.shopNow}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
