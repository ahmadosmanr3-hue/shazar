import { useMemo, useState } from 'react';
import { products } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import ProductCard from './ProductCard';
import CategoryFilter from './CategoryFilter';
import MonogramWatermark from './MonogramWatermark';

const CATEGORY_KEYS = ['all', 'outerwear', 'shirts', 'trousers', 'blazers', 'knitwear'];

function getCategoryCounts() {
  return CATEGORY_KEYS.reduce((acc, key) => {
    acc[key] =
      key === 'all'
        ? products.length
        : products.filter((p) => p.categoryKey === key).length;
    return acc;
  }, {});
}

const categoryCounts = getCategoryCounts();

export default function ProductGrid() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((product) => product.categoryKey === activeCategory);
  }, [activeCategory]);

  return (
    <section id="collection" className="relative overflow-hidden py-24 sm:py-32">
      <MonogramWatermark className="end-0 top-1/2 -translate-y-1/2 opacity-50" size="small" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-shazar-mocha/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="section-eyebrow mb-4">{t.products.eyebrow}</p>
          <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl">{t.products.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-shazar-cream/55 sm:text-lg">
            {t.products.description}
          </p>
        </div>

        <div className="sticky top-[4.5rem] z-40 -mx-4 mt-12 border-b border-shazar-mocha/15 bg-shazar-black/90 px-4 py-5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <p className="mb-4 text-center text-[10px] tracking-[0.3em] text-shazar-cream/35 uppercase">
            {t.products.filterBy}
          </p>
          <div className="relative">
            <div className="pointer-events-none absolute start-0 top-0 z-10 h-full w-8 bg-gradient-to-e from-shazar-black/90 to-transparent sm:hidden" />
            <div className="pointer-events-none absolute end-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-shazar-black/90 to-transparent sm:hidden" />
            <CategoryFilter
              active={activeCategory}
              onChange={setActiveCategory}
              counts={categoryCounts}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div
            key={activeCategory}
            className="mt-10 grid grid-cols-1 gap-7 animate-fade-in sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-up motion-reduce:animate-none"
                style={{ animationDelay: `${index * 70}ms`, opacity: 0 }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-center text-center">
            <p className="text-sm text-shazar-cream/40">{t.products.noResults}</p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="btn-outline mt-6 !px-6 !py-2.5 !text-[10px]"
            >
              {t.products.viewAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
