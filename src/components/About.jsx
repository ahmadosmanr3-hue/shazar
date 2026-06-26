import { useLanguage } from '../i18n/LanguageContext';
import MonogramWatermark from './MonogramWatermark';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative border-y border-shazar-mocha/15 py-24 sm:py-32">
      <MonogramWatermark className="-start-6 bottom-0 opacity-60" size="small" />
      <div className="absolute inset-0 bg-gradient-to-b from-shazar-coffee/8 via-transparent to-shazar-coffee/8" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="relative">
          <div className="absolute -start-4 top-8 h-full w-px bg-gradient-to-b from-shazar-gold/50 via-shazar-mocha/30 to-transparent" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80"
              alt="SHAZAR men's tailoring"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-shazar-black/60 via-transparent to-transparent" />
          </div>
        </div>

        <div>
          <p className="section-eyebrow mb-4">{t.about.eyebrow}</p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">{t.about.title}</h2>
          <div className="mt-4 h-px w-16 bg-gradient-to-r from-shazar-gold to-transparent" />
          <p className="mt-7 text-base leading-relaxed text-shazar-cream/65 sm:text-lg">
            {t.about.paragraph1}
          </p>
          <p className="mt-4 text-base leading-relaxed text-shazar-cream/50">
            {t.about.paragraph2}
          </p>
          <ul className="mt-10 space-y-4">
            {t.about.values.map((value) => (
              <li
                key={value}
                className="flex items-center gap-4 border border-shazar-mocha/15 bg-shazar-coffee/10 px-5 py-3.5 text-sm text-shazar-cream/75"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-shazar-gold/30 text-[10px] text-shazar-gold">
                  ✦
                </span>
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
