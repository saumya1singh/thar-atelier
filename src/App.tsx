import { Component, useEffect, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Header, Toast } from './components/Shell';
import { ChatWidget } from './components/Stylist';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/Product';
import { CartPage, Checkout, Confirmation, Orders, Wishlist } from './pages/Commerce';
import StylistPage from './pages/StylistPage';
import Lookbook from './pages/Lookbook';
import SizeGuide from './pages/SizeGuide';
import { Contact, Craft, Faq, NotFound, Privacy, Shipping, Terms } from './pages/Info';
import Admin from './pages/Admin';

class Guard extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  render() { return this.state.bad ? <div className="wrap py-32 text-center"><h1 className="text-5xl mb-4">Something came loose</h1><p className="mb-8">This page did not load properly. Your bag is safe.</p><a className="btn-dark" href={import.meta.env.BASE_URL}>Reload the shop</a></div> : this.props.children; }
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, [pathname]);
  return <>
    <button className="sr-only focus:not-sr-only focus:fixed focus:z-[80] focus:top-2 focus:left-2 btn-dark" onClick={() => document.getElementById('main')?.focus()}>Skip to content</button>
    <Header />
    <main id="main" tabIndex={-1} className="outline-none min-h-[70vh]"><Guard key={pathname}>
      <Routes>
        <Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/product/:slug" element={<ProductPage key={pathname} />} />
        <Route path="/cart" element={<CartPage />} /><Route path="/checkout" element={<Checkout />} /><Route path="/order/:id" element={<Confirmation />} /><Route path="/orders" element={<Orders />} /><Route path="/wishlist" element={<Wishlist />} />
        <Route path="/stylist" element={<StylistPage />} /><Route path="/lookbook" element={<Lookbook />} /><Route path="/craft" element={<Craft />} /><Route path="/about" element={<Craft />} /><Route path="/contact" element={<Contact />} />
        <Route path="/shipping" element={<Shipping />} /><Route path="/size-guide" element={<SizeGuide />} /><Route path="/faq" element={<Faq />} /><Route path="/privacy" element={<Privacy />} /><Route path="/terms" element={<Terms />} /><Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Routes></Guard>
    </main>
    <Footer />
    {!/^\/(stylist|admin|checkout)/.test(pathname) && <ChatWidget lift={/^\/product/.test(pathname)} />}
    <Toast />
  </>;
}
