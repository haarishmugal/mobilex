import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategorySection from "./components/CategorySection.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Footer from "./components/Footer.jsx";
import { CartProvider } from "./context/CartContext.jsx";

function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <ProductGrid />
      <WhyChooseUs />
    </>
  );
}
function App() {
  return (
    <CartProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />
      </Routes>

      <Footer />
    </CartProvider>
  );
}
export default App;