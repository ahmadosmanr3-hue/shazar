import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { t } = useLanguage();
  const { toast, setToast, setIsOpen } = useCart();

  if (!toast) return null;

  const productName = t.items[toast.productKey]?.name;

  return (
    <div
      className="fixed bottom-24 start-4 end-4 z-[90] mx-auto flex max-w-sm animate-slide-up items-center gap-4 border border-shazar-mocha/30 bg-shazar-black/95 p-4 shadow-luxury backdrop-blur-xl sm:bottom-6 sm:start-auto sm:end-6 sm:mx-0 md:bottom-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-shazar-gold/30 bg-shazar-mocha/30">
        <svg className="h-5 w-5 text-shazar-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-shazar-beige">{productName}</p>
        <p className="text-[10px] tracking-wider text-shazar-cream/50 uppercase">{t.cart.addedToCart}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          setToast(null);
          setIsOpen(true);
        }}
        className="shrink-0 text-[10px] tracking-[0.15em] text-shazar-gold uppercase transition-colors hover:text-shazar-beige"
      >
        {t.cart.viewCart}
      </button>
      <button
        type="button"
        onClick={() => setToast(null)}
        className="shrink-0 p-1 text-shazar-cream/40 transition-colors hover:text-shazar-beige"
        aria-label={t.cart.close}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
