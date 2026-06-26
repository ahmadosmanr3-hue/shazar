import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCart } from '../context/CartContext';

function formatPrice(price, locale) {
  return new Intl.NumberFormat(locale === 'ckb' ? 'ckb-IQ' : locale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}

export default function CheckoutModal() {
  const { t, locale } = useLanguage();
  const { checkoutOpen, setCheckoutOpen, items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({ name: '', location: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  }

  function handleClose() {
    setCheckoutOpen(false);
    setSubmitted(false);
    setForm({ name: '', location: '', phone: '' });
  }

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-opacity duration-300 ${
        checkoutOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <button
        type="button"
        className="absolute inset-0 bg-shazar-black/80 backdrop-blur-md"
        onClick={handleClose}
        aria-label={t.cart.close}
        tabIndex={checkoutOpen ? 0 : -1}
      />

      <div
        className={`relative w-full max-w-md border border-shazar-mocha/30 bg-shazar-black p-6 shadow-luxury transition-all duration-300 motion-reduce:transition-none sm:p-8 ${
          checkoutOpen ? 'animate-scale-in scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        role="dialog"
        aria-label={t.checkout.title}
        aria-hidden={!checkoutOpen}
      >
        <button
          type="button"
          onClick={handleClose}
          className="absolute end-4 top-4 border border-shazar-mocha/30 p-2 text-shazar-cream transition-colors hover:border-shazar-gold/40 hover:bg-shazar-coffee/30"
          aria-label={t.cart.close}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center border border-shazar-gold/30 bg-shazar-mocha/20">
              <svg className="h-8 w-8 text-shazar-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="font-serif text-2xl text-shazar-beige">{t.checkout.successTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-shazar-cream/60">{t.checkout.successMessage}</p>
            <button type="button" onClick={handleClose} className="btn-primary mt-8">
              {t.checkout.close}
            </button>
          </div>
        ) : (
          <>
            <p className="section-eyebrow !text-[10px]">SHAZAR</p>
            <h2 className="mt-2 font-serif text-2xl text-shazar-beige">{t.checkout.title}</h2>
            <p className="mt-2 text-sm text-shazar-cream/55">{t.checkout.subtitle}</p>

            <div className="mt-5 border border-shazar-mocha/20 bg-shazar-coffee/10 p-4">
              <p className="text-[10px] tracking-[0.2em] text-shazar-cream/45 uppercase">{t.cart.total}</p>
              <p className="mt-1 font-serif text-xl text-shazar-gold">{formatPrice(totalPrice, locale)}</p>
              <p className="mt-1 text-xs text-shazar-cream/40">
                {items.length} {items.length === 1 ? t.checkout.item : t.checkout.items}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="checkout-name" className="mb-2 block text-[10px] tracking-[0.2em] text-shazar-cream/55 uppercase">
                  {t.checkout.name}
                </label>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-shazar-mocha/40 bg-shazar-coffee/15 px-4 py-3 text-sm text-shazar-beige placeholder:text-shazar-cream/25 focus:border-shazar-gold/50 focus:outline-none"
                  placeholder={t.checkout.namePlaceholder}
                />
              </div>
              <div>
                <label htmlFor="checkout-location" className="mb-2 block text-[10px] tracking-[0.2em] text-shazar-cream/55 uppercase">
                  {t.checkout.location}
                </label>
                <input
                  id="checkout-location"
                  name="location"
                  type="text"
                  required
                  value={form.location}
                  onChange={handleChange}
                  className="w-full border border-shazar-mocha/40 bg-shazar-coffee/15 px-4 py-3 text-sm text-shazar-beige placeholder:text-shazar-cream/25 focus:border-shazar-gold/50 focus:outline-none"
                  placeholder={t.checkout.locationPlaceholder}
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" className="mb-2 block text-[10px] tracking-[0.2em] text-shazar-cream/55 uppercase">
                  {t.checkout.phone}
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-shazar-mocha/40 bg-shazar-coffee/15 px-4 py-3 text-sm text-shazar-beige placeholder:text-shazar-cream/25 focus:border-shazar-gold/50 focus:outline-none"
                  placeholder={t.checkout.phonePlaceholder}
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                {t.checkout.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
