import { LANGUAGES } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative">
      <label htmlFor="language-select" className="sr-only">
        Select language
      </label>
      <select
        id="language-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className="cursor-pointer appearance-none rounded-none border border-shazar-mocha/40 bg-shazar-coffee/20 px-3 py-2 pe-8 text-[11px] tracking-wider text-shazar-cream uppercase transition-colors hover:border-shazar-gold/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-shazar-gold"
      >
        {Object.entries(LANGUAGES).map(([code, { label }]) => (
          <option key={code} value={code} className="bg-shazar-black text-shazar-beige">
            {label}
          </option>
        ))}
      </select>
      <span
        className="pointer-events-none absolute inset-y-0 end-2.5 flex items-center text-shazar-gold/60"
        aria-hidden="true"
      >
        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </div>
  );
}
