import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart.js";

const navLinks = [
  ["Shop", "/#products"],
  ["Categories", "/#categories"],
  ["Track Order", "/track-order"],
  ["Support", "/support"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlistCount, openDrawer } = useCart();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e3e9ed] bg-white/95 backdrop-blur-md">
      <div className="bg-[#17212b] px-4 py-1.5 text-center text-[11px] font-medium text-slate-200 sm:text-xs">
        <span>Demo storefront · Try promo code </span>
        <strong className="font-bold text-[#56bdc5]">MOBILE10</strong>
        <span> for 10% off · Free demo shipping over ₹999</span>
      </div>

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5"
          aria-label="MobileX home"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#087e8b] to-[#055861] font-bold text-white shadow-xs"
          >
            M
          </span>
          <span className="font-[Manrope] text-lg font-extrabold tracking-tight text-[#17212b]">
            MOBILE<span className="text-[#087e8b]">X</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map(([label, href]) => (
            <Link
              key={label}
              to={href}
              className="text-sm font-semibold text-[#53616d] transition-colors hover:text-[#087e8b]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${wishlistCount} ${
              wishlistCount === 1 ? "item" : "items"
            }`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#e3e9ed] px-3 text-sm font-semibold text-[#17212b] transition-colors hover:border-[#087e8b] hover:text-[#087e8b]"
          >
            <svg
              aria-hidden="true"
              className="h-4.5 w-4.5"
              viewBox="0 0 24 24"
              fill={wishlistCount > 0 ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M12 20.5s-7.5-4.6-9.5-9A5.4 5.4 0 0 1 12 6.6a5.4 5.4 0 0 1 9.5 4.9c-2 4.4-9.5 9-9.5 9Z" />
            </svg>
            <span className="hidden sm:inline">Saved</span>
            {wishlistCount > 0 && (
              <span
                aria-hidden="true"
                className="grid h-5 min-w-5 place-items-center rounded-full bg-[#17212b] px-1 text-[11px] font-bold text-white"
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart drawer, ${cartCount} ${
              cartCount === 1 ? "item" : "items"
            }`}
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-[#e3e9ed] bg-white px-3 text-sm font-semibold text-[#17212b] transition-colors hover:border-[#087e8b] hover:text-[#087e8b]"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.5L20 9H6" />
              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="grid h-5 min-w-5 place-items-center rounded-full bg-[#087e8b] px-1 text-[11px] font-bold text-white"
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#e3e9ed] lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <span aria-hidden="true">&#215;</span>
            ) : (
              <span aria-hidden="true">&#9776;</span>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#e3e9ed] bg-white px-4 py-3 lg:hidden"
        >
          {navLinks.map(([label, href]) => (
            <Link
              key={label}
              to={href}
              onClick={closeMenu}
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#53616d] hover:bg-[#f3f7f8] hover:text-[#087e8b]"
            >
              {label}
            </Link>
          ))}
          <Link
            to="/cart"
            onClick={closeMenu}
            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-[#53616d] hover:bg-[#f3f7f8] hover:text-[#087e8b]"
          >
            Shopping cart ({cartCount})
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
