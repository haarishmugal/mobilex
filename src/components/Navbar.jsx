import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">

        <div className="rounded-2xl border border-black/5 bg-[#f7f5f0]/90 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:px-6">

          {/* ================= MAIN NAV ================= */}

          <div className="flex h-16 items-center justify-between">

            {/* LOGO */}

            <Link
              to="/"
              className="group flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-sm font-bold text-white transition duration-500 group-hover:rotate-6 group-hover:scale-105">
                M
              </div>

              <div className="leading-none">

                <span className="block font-serif text-xl font-bold tracking-tight text-[#171717]">
                  MOBILE<span className="text-[#555555]">X</span>
                </span>

                <span className="mt-1 hidden text-[8px] font-semibold uppercase tracking-[0.25em] text-gray-500 sm:block">
                  Mobile Accessories
                </span>

              </div>
            </Link>


            {/* ================= DESKTOP NAV ================= */}

            <nav className="hidden items-center gap-1 lg:flex">

              <Link
                to="/"
                className="rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#333333]"
              >
                Home
              </Link>

              <a
                href="/#products"
                className="group rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition duration-300 hover:bg-white hover:text-[#171717]"
              >
                Products
              </a>

              <a
                href="/#categories"
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition duration-300 hover:bg-white hover:text-[#171717]"
              >
                Categories
              </a>

              <a
                href="/#about"
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition duration-300 hover:bg-white hover:text-[#171717]"
              >
                About
              </a>

            </nav>


            {/* ================= RIGHT ACTIONS ================= */}

            <div className="flex items-center gap-2">

              {/* SEARCH */}

              <button
                type="button"
                aria-label="Search"
                className="hidden h-10 w-10 items-center justify-center rounded-full text-[#333333] transition duration-300 hover:bg-white hover:scale-105 sm:flex"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.7"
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


              {/* CART */}

              <Link
                to="/cart"
                aria-label="Shopping cart"
                className="group relative flex h-10 w-10 items-center justify-center rounded-full text-[#333333] transition duration-300 hover:bg-white hover:scale-105"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.7"
                  stroke="currentColor"
                  className="h-5 w-5 transition duration-300 group-hover:scale-110"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835L5.61 6.75m0 0h13.764c.87 0 1.502.82 1.283 1.662l-1.5 5.75a1.313 1.313 0 0 1-1.273.98H8.07a1.313 1.313 0 0 1-1.272-.98L5.61 6.75Zm2.46 8.392-.65 2.356A1.313 1.313 0 0 0 8.688 19.1h8.624M9 21h.008M18 21h.008"
                  />
                </svg>

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#171717] px-1 text-[10px] font-bold text-white ring-2 ring-[#f7f5f0]">
                    {cartCount}
                  </span>
                )}

              </Link>


              {/* MOBILE MENU */}

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#333333] transition duration-300 hover:bg-white lg:hidden"
              >

                {menuOpen ? (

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
                    className="h-5 w-5"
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
            className={`overflow-hidden transition-all duration-500 lg:hidden ${
              menuOpen
                ? "max-h-96 pb-4 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >

            <nav className="border-t border-black/5 pt-3">

              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-[#171717] transition hover:bg-white"
              >
                Home
              </Link>

              <a
                href="/#products"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-white hover:text-[#171717]"
              >
                Products
              </a>

              <a
                href="/#categories"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-white hover:text-[#171717]"
              >
                Categories
              </a>

              <a
                href="/#about"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-gray-600 transition hover:bg-white hover:text-[#171717]"
              >
                About
              </a>

              <Link
                to="/cart"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-between rounded-xl bg-[#171717] px-4 py-3 font-semibold text-white transition hover:bg-[#333333]"
              >
                <span>Shopping Cart</span>

                {cartCount > 0 && (
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-bold text-[#171717]">
                    {cartCount}
                  </span>
                )}
              </Link>

            </nav>

          </div>

        </div>

      </div>
    </header>
  );
}

export default Navbar;