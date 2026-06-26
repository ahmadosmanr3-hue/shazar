import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTIONS = ['home', 'collection'];

export default function MobileBottomNav() {
  const { t } = useLanguage();
  const { totalItems, setIsOpen, badgePulse } = useCart();
  const activeSection = useScrollSpy(SECTIONS, 100);

  const links = [
  {
      key: 'home',
      href: '#home',
      sectionId: 'home',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      key: 'shop',
      href: '#collection',
      sectionId: 'collection',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-shazar-mocha/25 bg-shazar-black/95 backdrop-blur-xl md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {links.map(({ key, href, sectionId, icon }) => {
          const isActive = activeSection === sectionId;
          return (
            <a
              key={key}
              href={href}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-[9px] tracking-[0.15em] uppercase transition-colors ${
                isActive ? 'text-shazar-gold' : 'text-shazar-cream/45'
              }`}
            >
              <span className={isActive ? 'text-shazar-gold' : 'text-shazar-cream/50'}>{icon}</span>
              {key === 'shop' ? t.nav.collection : t.nav[key]}
            </a>
          );
        })}

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative flex flex-1 flex-col items-center gap-1 py-3 text-[9px] tracking-[0.15em] text-shazar-cream/45 uppercase transition-colors active:text-shazar-gold"
          aria-label={t.nav.cart}
        >
          <span className="relative text-shazar-cream/50">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span
                className={`absolute -top-1.5 -end-2 flex h-4 min-w-4 items-center justify-center bg-shazar-gold px-0.5 text-[8px] font-bold text-shazar-black ${badgePulse ? 'animate-badge-bounce' : ''}`}
              >
                {totalItems}
              </span>
            )}
          </span>
          {t.nav.cart}
        </button>
      </div>
    </nav>
  );
}
