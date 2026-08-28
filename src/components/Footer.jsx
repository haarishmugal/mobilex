import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      {/* Main Footer */}

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}

          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f5f0] font-serif text-lg font-bold text-[#171717] transition duration-300 group-hover:scale-105">
                M
              </div>

              <span className="font-serif text-xl font-bold tracking-wide">
                MOBILE<span className="italic text-[#cfc8bb]">X</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Your trusted destination for stylish, reliable
              and affordable mobile accessories.
            </p>

            {/* Social Icons */}

            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-bold text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#f7f5f0] hover:text-[#171717]"
                aria-label="Instagram"
              >
                ◎
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-bold text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#f7f5f0] hover:text-[#171717]"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm font-bold text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-[#f7f5f0] hover:text-[#171717]"
                aria-label="Twitter"
              >
                𝕏
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-3.5">
              <Link
                to="/"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Home
              </Link>

              <a
                href="/#products"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Products
              </a>

              <a
                href="/#categories"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Categories
              </a>

              <a
                href="/#about"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                About Us
              </a>
            </div>
          </div>

          {/* Customer Support */}

          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-[0.18em] text-white">
              Customer Support
            </h3>

            <div className="mt-6 flex flex-col gap-3.5">
              <a
                href="#"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Contact Us
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Shipping Information
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                Return Policy
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition duration-300 hover:translate-x-1 hover:text-white"
              >
                FAQ
              </a>
            </div>
          </div>

          {/* Contact */}

          <div>
            <h3 className="font-serif text-sm font-bold uppercase tracking-[0.18em] text-white">
              Get In Touch
            </h3>

            <div className="mt-6 space-y-5">
              {/* Email */}

              <div className="flex gap-3">
                <span className="mt-0.5 text-[#cfc8bb]">
                  ✉
                </span>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Email
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    support@mobilex.com
                  </p>
                </div>
              </div>

              {/* Phone */}

              <div className="flex gap-3">
                <span className="mt-0.5 text-[#cfc8bb]">
                  ☎
                </span>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Location */}

              <div className="flex gap-3">
                <span className="mt-0.5 text-[#cfc8bb]">
                  📍
                </span>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Location
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} MobileX. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a
              href="#"
              className="text-xs text-gray-500 transition duration-300 hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-xs text-gray-500 transition duration-300 hover:text-white"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;