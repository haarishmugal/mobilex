import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-[#25313a] bg-[#17212b] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="text-lg font-extrabold tracking-tight">
            MOBILE<span className="text-[#56bdc5]">X</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
            Everyday cases, chargers, cables, and audio gear built for modern
            phones.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Shop
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/#products" className="hover:text-white">
              All products
            </Link>
            <Link to="/?category=Audio#products" className="hover:text-white">
              Audio
            </Link>
            <Link to="/?category=Chargers#products" className="hover:text-white">
              Chargers
            </Link>
            <Link to="/?category=Cases#products" className="hover:text-white">
              Cases
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Customer Care
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/track-order" className="hover:text-white">
              Track order
            </Link>
            <Link to="/support" className="hover:text-white">
              Support &amp; contact
            </Link>
            <Link to="/wishlist" className="hover:text-white">
              Saved wishlist
            </Link>
            <Link to="/cart" className="hover:text-white">
              Shopping cart
            </Link>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Policies (Templates)
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            <Link to="/shipping-returns" className="hover:text-white">
              Shipping &amp; returns
            </Link>
            <Link to="/warranty" className="hover:text-white">
              Warranty &amp; quality
            </Link>
            <Link to="/privacy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms of service
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <span>&#169; {new Date().getFullYear()} MobileX</span>
          <span>
            Demo storefront preview · Sample catalog &amp; simulated checkout
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
