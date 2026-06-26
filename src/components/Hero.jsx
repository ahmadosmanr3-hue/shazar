import { useLanguage } from '../i18n/LanguageContext';
import MonogramWatermark from './MonogramWatermark';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] items-center overflow-hidden pt-20 sm:min-h-screen"
    >
      <MonogramWatermark className="-end-8 top-1/4 sm:end-8" />
      <div className="absolute inset-0 bg-shazar-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_rgba(93,64,55,0.3)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,_rgba(196,165,116,0.06)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjciIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjYSkiIG9wYWNpdHk9IjEiLz48L3N2Zz4=')]" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-8 lg:py-28">
        <div className="order-2 animate-fade-up lg:order-1">
          <div className="mb-6 inline-flex items-center gap-3 border border-shazar-mocha/30 bg-shazar-coffee/10 px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-shazar-gold" />
            <p className="section-eyebrow !tracking-[0.25em]">{t.hero.eyebrow}</p>
          </div>

          <h1 className="font-serif text-4xl leading-[1.1] text-shazar-beige sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            {t.hero.title}
            <br />
            <span className="bg-gradient-to-r from-shazar-cream to-shazar-gold bg-clip-text italic text-transparent">
              {t.hero.titleAccent}
            </span>
          </h1>

          <p className="mt-7 max-w-md text-base leading-relaxed text-shazar-cream/60 sm:text-lg">
            {t.hero.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#collection" className="btn-primary">
              {t.hero.cta}
            </a>
            <a href="#about" className="btn-outline">
              {t.hero.secondary}
            </a>
          </div>

          <div className="mt-14 flex gap-10 border-t border-shazar-mocha/20 pt-8">
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl text-shazar-gold">{stat.value}</p>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-shazar-cream/40 uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 animate-fade-up lg:order-2" style={{ animationDelay: '150ms', opacity: 0 }}>
          <div className="relative">
            <div className="absolute -inset-4 border border-shazar-gold/10" />
            <div className="absolute -end-6 -top-6 hidden h-24 w-24 border border-shazar-mocha/30 lg:block" />
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&q=80"
                alt="SHAZAR men's luxury fashion"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-shazar-black/70 via-transparent to-shazar-black/20" />
            </div>
            <div className="absolute -bottom-5 start-6 glass-panel px-5 py-3">
              <p className="text-[10px] tracking-[0.25em] text-shazar-gold uppercase">SHAZAR</p>
              <p className="mt-0.5 text-xs text-shazar-cream/60">{t.hero.caption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
