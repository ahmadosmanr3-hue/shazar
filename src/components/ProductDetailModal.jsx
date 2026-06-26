import { useEffect, useState } from 'react';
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

export default function ProductDetailModal() {
  const { t, locale } = useLanguage();
  const { selectedProduct, closeProduct } = useUI();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setSelectedSize('M');
      setJustAdded(false);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const item = t.items[selectedProduct.key];
  const imageUrl = selectedProduct.image.replace('w=800', 'w=1200');

  function handleAddToCart() {
    addToCart({ ...selectedProduct, size: selectedSize });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  function handleClose() {
    closeProduct();
    setSelectedSize('M');
    setJustAdded(false);
  }

  return (
    <div className="fixed inset-0 z-[85] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-shazar-black/80 backdrop-blur-md"
        onClick={handleClose}
        aria-label={t.cart.close}
      />

      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto overscroll-contain border border-shazar-mocha/30 bg-shazar-black shadow-luxury animate-slide-up sm:max-h-[85vh] sm:flex-row sm:overflow-hidden sm:animate-scale-in"
        role="dialog"
        aria-label={item.name}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute end-4 top-4 z-10 border border-shazar-mocha/30 bg-shazar-black/80 p-2 text-shazar-cream backdrop-blur-sm transition-colors hover:border-shazar-gold/40"
          aria-label={t.cart.close}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image — shorter on mobile so details are visible below */}
        <div className="relative h-[36vh] max-h-[280px] w-full shrink-0 sm:h-auto sm:max-h-none sm:min-h-[480px] sm:w-1/2">
          <ProductImage src={imageUrl} alt={selectedProduct.imageAlt} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-shazar-black/50 via-transparent to-transparent sm:bg-gradient-to-r" />
          <span className="absolute start-4 top-4 border border-shazar-gold/20 bg-shazar-black/75 px-3 py-1.5 text-[10px] tracking-[0.2em] text-shazar-gold uppercase backdrop-blur-md">
            {item.category}
          </span>
        </div>

        {/* Details — scrolls with modal on mobile, scrolls independently on desktop */}
        <div className="flex flex-col p-5 pb-8 sm:min-h-0 sm:flex-1 sm:overflow-y-auto sm:p-8">
          <p className="section-eyebrow !text-[10px]">{t.products.eyebrow}</p>
          <h2 className="mt-2 font-serif text-2xl text-shazar-beige sm:text-3xl">{item.name}</h2>
          <p className="mt-3 font-serif text-xl text-shazar-gold">
            {formatPrice(selectedProduct.price, locale)}
          </p>

          <div className="mt-4 h-px w-12 bg-gradient-to-r from-shazar-gold/60 to-transparent" />

          <p className="mt-5 text-sm leading-relaxed text-shazar-cream/65">{item.description}</p>

          <div className="mt-5 border border-shazar-mocha/20 bg-shazar-coffee/10 px-4 py-3">
            <p className="text-[10px] tracking-[0.2em] text-shazar-cream/40 uppercase">{t.products.material}</p>
            <p className="mt-1 text-sm text-shazar-cream/75">{item.material}</p>
          </div>

          <div className="mt-6">
            <SizeSelector
              label={t.products.selectSize}
              selected={selectedSize}
              onChange={setSelectedSize}
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:mt-auto sm:pt-8 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`btn-primary flex-1 ${justAdded ? '!from-shazar-bronze !to-shazar-gold/80' : ''}`}
            >
              {justAdded ? `✓ ${t.products.added}` : t.products.addToCart}
            </button>
            <button type="button" onClick={handleClose} className="btn-outline flex-1 sm:max-w-[140px]">
              {t.cart.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
