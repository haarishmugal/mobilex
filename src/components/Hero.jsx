import Reveal from "./Reveal.jsx";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f7f5f0]"
    >
      {/* =====================================================
          BACKGROUND DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] animate-pulse rounded-full bg-[#e9e5dc] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-white/60 blur-3xl" />


      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">

        {/* =================================================
            HERO GRID
        ================================================= */}

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">


          {/* =================================================
              LEFT CONTENT
          ================================================= */}

          <Reveal
            delay={100}
            className="relative z-10 text-center lg:text-left"
          >

            {/* Badge */}

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#171717] opacity-50" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#171717]" />
              </span>

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
                Premium Mobile Accessories
              </span>

            </div>


            {/* Heading */}

            <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.02] tracking-tight text-[#171717] sm:text-6xl lg:text-7xl">

              Upgrade Your

              <span className="block italic transition-transform duration-500 hover:translate-x-1">
                Mobile Experience.
              </span>

            </h1>


            {/* Description */}

            <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 lg:mx-0">
              Discover stylish cases, powerful chargers, wireless earbuds
              and everyday accessories designed for your mobile lifestyle.
            </p>


            {/* =================================================
                BUTTONS
            ================================================= */}

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

              {/* Shop Now */}

              <a
                href="#products"
                className="group inline-flex items-center justify-center gap-4 rounded-full bg-[#171717] px-8 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#333333] hover:shadow-xl"
              >
                <span>
                  Shop Now
                </span>

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>


              {/* Explore Categories */}

              <a
                href="#categories"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-black/10 bg-white px-8 py-4 text-sm font-bold text-[#171717] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-lg"
              >
                <span>
                  Explore Categories
                </span>

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

            </div>


            {/* =================================================
                TRUST INFORMATION
            ================================================= */}

            <div className="mx-auto mt-10 grid max-w-xl grid-cols-3 border-t border-black/10 pt-7 lg:mx-0">

              {/* Products */}

              <div className="group px-2 text-center lg:text-left">

                <p className="font-serif text-2xl font-bold text-[#171717] transition-transform duration-300 group-hover:-translate-y-1 sm:text-3xl">
                  500+
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-gray-500 sm:text-xs">
                  Products
                </p>

              </div>


              {/* Rating */}

              <div className="group border-l border-black/10 px-2 text-center lg:pl-7 lg:text-left">

                <p className="font-serif text-2xl font-bold text-[#171717] transition-transform duration-300 group-hover:-translate-y-1 sm:text-3xl">
                  4.8
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-gray-500 sm:text-xs">
                  Customer Rating
                </p>

              </div>


              {/* Delivery */}

              <div className="group border-l border-black/10 px-2 text-center lg:pl-7 lg:text-left">

                <p className="font-serif text-2xl font-bold text-[#171717] transition-transform duration-300 group-hover:-translate-y-1 sm:text-3xl">
                  Fast
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-gray-500 sm:text-xs">
                  Delivery
                </p>

              </div>

            </div>

          </Reveal>


          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <Reveal
            delay={250}
            className="relative mx-auto w-full max-w-lg"
          >

            {/* Background Circle */}

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-[#e8e3d9] sm:h-[430px] sm:w-[430px] lg:h-[470px] lg:w-[470px]" />


            {/* =================================================
                FLOATING PRODUCT CARD
            ================================================= */}

            <div className="animate-[float_5s_ease-in-out_infinite] group relative z-10 rounded-[2rem] border border-white/80 bg-white p-3 shadow-[0_30px_80px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_100px_rgba(0,0,0,0.18)]">


              {/* Product Image */}

              <div className="relative overflow-hidden rounded-[1.5rem]">

                <img
                  src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=1200&q=90"
                  alt="Premium Wireless Earbuds"
                  className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[420px] lg:h-[450px]"
                />


                {/* Image Overlay */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />


                {/* Best Seller */}

                <div className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#171717] shadow-lg transition-transform duration-300 group-hover:scale-105">
                  Best Seller
                </div>


                {/* Floating Rating */}

                <div className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-[#171717] shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1">
                  <span className="text-yellow-500">
                    ★
                  </span>

                  4.8 Rating
                </div>

              </div>


              {/* =================================================
                  PRODUCT INFORMATION
              ================================================= */}

              <div className="flex items-center justify-between gap-4 px-3 pb-2 pt-5">

                {/* Product Name */}

                <div className="min-w-0">

                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">
                    Featured Product
                  </p>

                  <h2 className="mt-1 font-serif text-xl font-bold text-[#171717] sm:text-2xl">
                    Wireless Earbuds
                  </h2>

                </div>


                {/* Price */}

                <div className="shrink-0 text-right">

                  <p className="text-xl font-bold text-[#171717] sm:text-2xl">
                    ₹1,499
                  </p>

                  <p className="text-sm text-gray-400 line-through">
                    ₹1,999
                  </p>

                </div>

              </div>

            </div>

          </Reveal>

        </div>


        {/* =====================================================
            SERVICE BAR
        ===================================================== */}

        <Reveal
          delay={400}
          className="relative z-20 mt-20 grid overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)] sm:grid-cols-2 lg:grid-cols-4"
        >

          {/* Original */}

          <div className="group flex items-center gap-4 border-b border-black/5 p-6 transition-all duration-300 hover:bg-[#f7f5f0] lg:border-b-0 lg:border-r">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              ✓
            </div>

            <div>
              <h3 className="font-serif font-bold text-[#171717]">
                100% Original
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Genuine Products
              </p>
            </div>

          </div>


          {/* Returns */}

          <div className="group flex items-center gap-4 border-b border-black/5 p-6 transition-all duration-300 hover:bg-[#f7f5f0] lg:border-b-0 lg:border-r">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              ↻
            </div>

            <div>
              <h3 className="font-serif font-bold text-[#171717]">
                Easy Returns
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                7 Days Return Policy
              </p>
            </div>

          </div>


          {/* Payment */}

          <div className="group flex items-center gap-4 border-b border-black/5 p-6 transition-all duration-300 hover:bg-[#f7f5f0] sm:border-b-0 lg:border-r">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              $
            </div>

            <div>
              <h3 className="font-serif font-bold text-[#171717]">
                Secure Payment
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                100% Secure Checkout
              </p>
            </div>

          </div>


          {/* Support */}

          <div className="group flex items-center gap-4 p-6 transition-all duration-300 hover:bg-[#f7f5f0]">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] text-lg text-white transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              ?
            </div>

            <div>
              <h3 className="font-serif font-bold text-[#171717]">
                24/7 Support
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Dedicated Support
              </p>
            </div>

          </div>

        </Reveal>

      </div>

    </section>
  );
}

export default Hero;