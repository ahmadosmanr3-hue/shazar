import { LanguageProvider } from './i18n/LanguageContext';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ProductDetailModal from './components/ProductDetailModal';
import MobileBottomNav from './components/MobileBottomNav';
import Toast from './components/Toast';

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <UIProvider>
          <div className="min-h-screen">
            <Navbar />
            <main className="pb-20 md:pb-0">
              <Hero />
              <About />
              <ProductGrid />
            </main>
            <Footer />
            <CartDrawer />
            <CheckoutModal />
            <ProductDetailModal />
            <MobileBottomNav />
            <Toast />
          </div>
        </UIProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
