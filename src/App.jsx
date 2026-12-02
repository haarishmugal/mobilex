import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategorySection from "./components/CategorySection.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";

import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";

import Footer from "./components/Footer.jsx";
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
      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= MAIN CONTENT ================= */}
      <div>
        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* PRODUCT DETAILS */}
          <Route
            path="/product/:id"
            element={<ProductDetails />}
          />

          {/* CART */}
          <Route
            path="/cart"
            element={<Cart />}
          />

          {/* CHECKOUT */}
          <Route
            path="/checkout"
            element={<Checkout />}
          />

        </Routes>
      </div>

      {/* ================= FOOTER ================= */}
      <Footer />
    </CartProvider>
  );
}

export default App;
