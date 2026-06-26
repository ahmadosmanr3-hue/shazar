import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import ProductImage from './ProductImage';
import SizeSelector from './SizeSelector';

function formatPrice(price, locale) {
  return new Intl.NumberFormat(locale === 'ckb' ? 'ckb-IQ' : locale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}

export default function ProductCard({ product }) {
  const { t, locale } = useLanguage();
  const { addToCart } = useCart();
  const { openProduct } = useUI();
  const [selectedSize, setSelectedSize] = useState('M');
  const [justAdded, setJustAdded] = useState(false);
  const item = t.items[product.key];

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart({ ...product, size: selectedSize });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <article className="product-card group">
      <button
        type="button"
        onClick={() => openProduct(product)}
        className="relative aspect-[3/4] w-full overflow-hidden text-start"
        aria-label={`${t.products.viewDetails}: ${item.name}`}
      >
        <ProductImage
          src={product.image}
          alt={product.imageAlt}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-shazar-black/70 via-shazar-black/10 to-transparent" />
        <span className="absolute start-4 top-4 border border-shazar-gold/20 bg-shazar-black/75 px-3 py-1.5 text-[10px] tracking-[0.2em] text-shazar-gold uppercase backdrop-blur-md">
          {item.category}
        </span>

        <div className="absolute inset-0 flex items-center justify-center bg-shazar-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="border border-shazar-gold/40 bg-shazar-black/60 px-5 py-2.5 text-[10px] tracking-[0.2em] text-shazar-beige uppercase backdrop-blur-sm">
            {t.products.viewDetails}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-shazar-gold/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <button
          type="button"
          onClick={() => openProduct(product)}
          className="text-start transition-colors hover:text-shazar-cream"
        >
          <h3 className="font-serif text-lg leading-snug text-shazar-beige sm:text-xl">{item.name}</h3>
          <span className="mt-1 inline-block text-[10px] tracking-[0.15em] text-shazar-gold/60 uppercase md:hidden">
            {t.products.viewDetails} →
          </span>
        </button>
        <p className="mt-3 text-base font-light tracking-wide text-shazar-gold">
          {formatPrice(product.price, locale)}
        </p>

        <div className="mt-4" onClick={(e) => e.stopPropagation()}>
          <SizeSelector
            label={t.products.selectSize}
            selected={selectedSize}
            onChange={setSelectedSize}
          />
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`btn-primary mt-5 w-full !py-3 !text-[10px] ${justAdded ? '!from-shazar-bronze !to-shazar-gold/80' : ''}`}
        >
          {justAdded ? `✓ ${t.products.added}` : t.products.addToCart}
        </button>
      </div>
    </article>
  );
}
