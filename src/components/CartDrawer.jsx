import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';

function formatPrice(price, locale) {
  return new Intl.NumberFormat(locale === 'ckb' ? 'ckb-IQ' : locale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}

export default function CartDrawer() {
  const { t, locale } = useLanguage();
  const {
    items,
    isOpen,
    setIsOpen,
    setCheckoutOpen,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
  } = useCart();

  return (
    <>
      <button
        type="button"
        className={`fixed inset-0 z-[60] bg-shazar-black/70 backdrop-blur-md transition-opacity duration-300 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsOpen(false)}
        aria-label={t.cart.close}
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        className={`fixed inset-y-0 end-0 z-[70] flex w-full max-w-md flex-col border-s border-shazar-mocha/25 bg-shazar-black shadow-luxury transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
        }`}
        role="dialog"
        aria-label={t.cart.title}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-shazar-mocha/20 px-6 py-6">
          <div>
            <p className="section-eyebrow !text-[10px]">SHAZAR</p>
            <h2 className="mt-1 font-serif text-xl text-shazar-beige">
              {t.cart.title}
              {totalItems > 0 && (
                <span className="ms-2 text-sm font-sans text-shazar-gold">({totalItems})</span>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="border border-shazar-mocha/30 p-2 text-shazar-cream transition-all hover:border-shazar-gold/40 hover:bg-shazar-coffee/30 active:scale-95"
            aria-label={t.cart.close}
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center border border-shazar-mocha/30">
                <svg className="h-7 w-7 text-shazar-cream/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-sm text-shazar-cream/45">{t.cart.empty}</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item, index) => {
                const productName = t.items[item.key].name;
                return (
                  <li
                    key={item.id}
                    className="flex gap-4 border border-shazar-mocha/20 bg-shazar-coffee/10 p-4 animate-fade-in"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <img
                      src={item.image}
                      alt={productName}
                      className="h-24 w-20 shrink-0 object-cover"
                    />
                    <div className="flex flex-1 flex-col">
                      <p className="font-serif text-sm text-shazar-beige">{productName}</p>
                      <p className="mt-1 text-sm text-shazar-gold">
                        {formatPrice(item.price, locale)}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center border border-shazar-mocha/40 text-shazar-cream transition-all hover:border-shazar-gold/40 hover:bg-shazar-coffee/40 active:scale-90"
                            aria-label={t.cart.decrease}
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm text-shazar-beige">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center border border-shazar-mocha/40 text-shazar-cream transition-all hover:border-shazar-gold/40 hover:bg-shazar-coffee/40 active:scale-90"
                            aria-label={t.cart.increase}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] tracking-wider text-shazar-cream/40 uppercase transition-colors hover:text-shazar-beige"
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-shazar-mocha/20 bg-shazar-coffee/5 px-6 py-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs tracking-widest text-shazar-cream/50 uppercase">{t.cart.total}</span>
              <span className="font-serif text-xl text-shazar-gold">
                {formatPrice(totalPrice, locale)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setCheckoutOpen(true);
              }}
              className="btn-primary w-full"
            >
              {t.cart.checkout}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
