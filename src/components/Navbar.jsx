import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Get cart count
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/95 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}

        <Link
          to="/"
          className="group flex items-center gap-2"
        >

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-lg font-black text-white shadow-sm transition duration-300 group-hover:rotate-3 group-hover:bg-blue-600">
            M
          </div>

          <div className="leading-none">

            <span className="block text-xl font-black tracking-tight text-gray-900">
              MOBILE<span className="text-blue-600">X</span>
            </span>

            <span className="hidden text-[9px] font-semibold uppercase tracking-[0.25em] text-gray-400 sm:block">
              Mobile Accessories
            </span>

          </div>

        </Link>


        {/* ================= DESKTOP NAVIGATION ================= */}

        <nav className="hidden items-center gap-8 lg:flex">

          <Link
            to="/"
            className="py-2 text-sm font-semibold text-gray-900 transition hover:text-blue-600"
          >
            Home
          </Link>

          <a
            href="/#products"
            className="py-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
          >
            Products
          </a>

          <a
            href="/#categories"
            className="py-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
          >
            Categories
          </a>

          <a
            href="/#about"
            className="py-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
          >
            About
          </a>

        </nav>


        {/* ================= RIGHT ACTIONS ================= */}

        <div className="flex items-center gap-2">

          {/* Search */}

          <button
            type="button"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100 hover:text-blue-600 sm:flex"
            aria-label="Search"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="h-5 w-5"
            >

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />

            </svg>

          </button>


          {/* ================= CART ================= */}

          <Link
            to="/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
            aria-label="Shopping cart"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="h-5 w-5"
            >

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835L5.61 6.75m0 0h13.764c.87 0 1.502.82 1.283 1.662l-1.5 5.75a1.313 1.313 0 0 1-1.273.98H8.07a1.313 1.313 0 0 1-1.272-.98L5.61 6.75Zm2.46 8.392-.65 2.356A1.313 1.313 0 0 0 8.688 19.1h8.624M9 21h.008M18 21h.008"
              />

            </svg>


            {/* Dynamic Cart Count */}

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}

          </Link>


          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 hover:text-blue-600 lg:hidden"
            aria-label="Toggle menu"
          >

            {menuOpen ? (

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="h-6 w-6"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />

              </svg>

            ) : (

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="h-6 w-6"
              >

                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />

              </svg>

            )}

          </button>

        </div>

      </div>


      {/* ================= MOBILE MENU ================= */}

      <div
        className={`overflow-hidden border-t border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <nav className="mx-auto max-w-7xl px-4 py-5 sm:px-6">

          <div className="flex flex-col">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-gray-800 transition hover:bg-gray-50 hover:text-blue-600"
            >
              Home
            </Link>

            <a
              href="/#products"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
            >
              Products
            </a>

            <a
              href="/#categories"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
            >
              Categories
            </a>

            <a
              href="/#about"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-gray-50 hover:text-blue-600"
            >
              About
            </a>

            {/* Mobile Cart */}

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 font-semibold text-gray-800 transition hover:bg-blue-50 hover:text-blue-600"
            >

              <span>
                🛒 Shopping Cart
              </span>

              {cartCount > 0 && (
                <span className="rounded-full bg-blue-600 px-2.5 py-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}

            </Link>

          </div>

        </nav>

      </div>

    </header>
  );
}

export default Navbar;