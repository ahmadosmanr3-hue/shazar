import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer id="follow" className="relative border-t border-shazar-mocha/20 py-16 sm:py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-shazar-gold/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="text-center lg:text-start">
            <p className="font-serif text-2xl tracking-[0.2em] text-shazar-beige">SHAZAR</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-shazar-cream/45">
              {t.footer.tagline}
            </p>
          </div>

          <div className="text-center">
            <p className="section-eyebrow mb-6">{t.footer.followTitle}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <div className="social-dummy cursor-default" aria-label={t.footer.instagram}>
                <svg className="h-5 w-5 text-shazar-gold/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <div className="text-start">
                  <p className="text-xs text-shazar-beige">{t.footer.instagram}</p>
                  <p className="text-[10px] tracking-wider text-shazar-cream/35">@shazar</p>
                  <p className="mt-1 text-[9px] tracking-wider text-shazar-gold/50 uppercase">{t.footer.comingSoon}</p>
                </div>
              </div>

              <div className="social-dummy cursor-default" aria-label={t.footer.tiktok}>
                <svg className="h-5 w-5 text-shazar-gold/70" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
                <div className="text-start">
                  <p className="text-xs text-shazar-beige">{t.footer.tiktok}</p>
                  <p className="text-[10px] tracking-wider text-shazar-cream/35">@shazar</p>
                  <p className="mt-1 text-[9px] tracking-wider text-shazar-gold/50 uppercase">{t.footer.comingSoon}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 border-t border-shazar-mocha/15 pt-8">
          <div className="h-px w-8 bg-shazar-gold/40" />
          <p className="text-[10px] tracking-[0.25em] text-shazar-cream/35 uppercase">
            &copy; {year} SHAZAR — {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
