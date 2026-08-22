import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white">

      {/* Main Footer */}

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <div className="lg:col-span-1">

            <Link
              to="/"
              className="inline-flex items-center gap-2"
            >

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-black">
                M
              </div>

              <span className="text-xl font-black">
                MOBILE<span className="text-blue-500">X</span>
              </span>

            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-gray-400">
              Your trusted destination for stylish, reliable
              and affordable mobile accessories.
            </p>

            {/* Social Icons */}

            <div className="mt-6 flex gap-3">

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-gray-400 transition hover:bg-blue-600 hover:text-white"
                aria-label="Instagram"
              >
                ◎
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-gray-400 transition hover:bg-blue-600 hover:text-white"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-gray-400 transition hover:bg-blue-600 hover:text-white"
                aria-label="Twitter"
              >
                𝕏
              </a>

            </div>

          </div>


          {/* Quick Links */}

          <div>

            <h3 className="text-sm font-black uppercase tracking-widest text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link
                to="/"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Home
              </Link>

              <a
                href="/#products"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Products
              </a>

              <a
                href="/#categories"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Categories
              </a>

              <a
                href="/#about"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                About Us
              </a>

            </div>

          </div>


          {/* Customer Support */}

          <div>

            <h3 className="text-sm font-black uppercase tracking-widest text-white">
              Customer Support
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <a
                href="#"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Contact Us
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Shipping Information
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Return Policy
              </a>

              <a
                href="#"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                FAQ
              </a>

            </div>

          </div>


          {/* Contact */}

          <div>

            <h3 className="text-sm font-black uppercase tracking-widest text-white">
              Get In Touch
            </h3>

            <div className="mt-5 space-y-4">

              <div className="flex gap-3">

                <span className="text-blue-500">
                  ✉
                </span>

                <div>

                  <p className="text-xs text-gray-500">
                    Email
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    support@mobilex.com
                  </p>

                </div>

              </div>


              <div className="flex gap-3">

                <span className="text-blue-500">
                  ☎
                </span>

                <div>

                  <p className="text-xs text-gray-500">
                    Phone
                  </p>

                  <p className="mt-1 text-sm text-gray-300">
                    +91 98765 43210
                  </p>

                </div>

              </div>


              <div className="flex gap-3">

                <span className="text-blue-500">
                  📍
                </span>

                <div>

                  <p className="text-xs text-gray-500">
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

      <div className="border-t border-gray-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center sm:flex-row sm:px-6 lg:px-8 sm:text-left">

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} MobileX. All rights reserved.
          </p>

          <div className="flex gap-5">

            <a
              href="#"
              className="text-xs text-gray-500 transition hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-xs text-gray-500 transition hover:text-white"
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