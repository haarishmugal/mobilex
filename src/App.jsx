import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategorySection from "./components/CategorySection.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import QuickViewModal from "./components/QuickViewModal.jsx";
import Toast from "./components/Toast.jsx";
import ConsentBanner from "./components/ConsentBanner.jsx";

import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import TrackOrder from "./pages/TrackOrder.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import Support from "./pages/Support.jsx";
import NotFound from "./pages/NotFound.jsx";

import { CartProvider } from "./context/CartContext.jsx";

function Home() {
  return (
    <main>
      <Hero />
      <CategorySection />
      <ProductGrid />
      <WhyChooseUs />
    </main>
  );
}

function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <Navbar />

      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/support" element={<Support />} />
          <Route
            path="/shipping-returns"
            element={<PolicyPage type="shipping-returns" />}
          />
          <Route path="/warranty" element={<PolicyPage type="warranty" />} />
          <Route path="/privacy" element={<PolicyPage type="privacy" />} />
          <Route path="/terms" element={<PolicyPage type="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <Toast />
      <ConsentBanner />
    </CartProvider>
  );
}

export default App;
