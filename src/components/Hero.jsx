function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white"
    >
      {/* ================= BACKGROUND DECORATION ================= */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-50" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-gray-50" />

      {/* ================= MAIN CONTAINER ================= */}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">

        {/* ===================================================== */}
        {/* LEFT SIDE */}
        {/* ===================================================== */}

        <div className="relative z-10 text-center lg:text-left">

          {/* Badge */}

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">

            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Premium Mobile Accessories
            </span>

          </div>


          {/* Heading */}

          <h1 className="mx-auto max-w-2xl text-4xl font-black leading-tight tracking-tight text-gray-950 sm:text-5xl md:text-6xl lg:mx-0 lg:text-6xl">

            Upgrade Your

            <span className="block text-blue-600">
              Mobile Experience.
            </span>

          </h1>


          {/* Description */}

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-500 sm:text-lg lg:mx-0">
            Discover stylish cases, powerful chargers, wireless
            earbuds and everyday accessories designed for your
            mobile lifestyle.
          </p>


          {/* ================= BUTTONS ================= */}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">

            {/* Shop Now */}

            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gray-950 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-gray-900/10 transition duration-300 hover:-translate-y-1 hover:bg-blue-600"
            >
              Shop Now

              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </a>


            {/* Categories */}

            <a
              href="#categories"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-7 py-3.5 text-sm font-bold text-gray-800 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:text-blue-600"
            >
              Explore Categories
            </a>

          </div>


          {/* ================= TRUST INFORMATION ================= */}

          <div className="mx-auto mt-8 flex max-w-lg items-center justify-center border-t border-gray-100 pt-6 lg:mx-0 lg:justify-start">

            {/* Products */}

            <div className="flex-1 text-center lg:text-left">

              <p className="text-xl font-black text-gray-900">
                500+
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Products
              </p>

            </div>


            {/* Divider */}

            <div className="h-10 w-px bg-gray-200" />


            {/* Rating */}

            <div className="flex-1 text-center lg:pl-6 lg:text-left">

              <p className="text-xl font-black text-gray-900">
                4.8
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Customer Rating
              </p>

            </div>


            {/* Divider */}

            <div className="h-10 w-px bg-gray-200" />


            {/* Delivery */}

            <div className="flex-1 text-center lg:pl-6 lg:text-left">

              <p className="text-xl font-black text-gray-900">
                Fast
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Delivery
              </p>

            </div>

          </div>

        </div>


        {/* ===================================================== */}
        {/* RIGHT SIDE */}
        {/* ===================================================== */}

        <div className="relative flex items-center justify-center lg:justify-end">

          {/* Background Circle */}

          <div className="absolute h-64 w-64 rounded-full bg-blue-50 sm:h-80 sm:w-80" />


          {/* Product */}

          <div className="relative w-full max-w-sm sm:max-w-md">

            {/* Product Card */}

            <div className="rounded-3xl bg-white p-3 shadow-2xl">

              {/* Product Image */}

              <div className="relative overflow-hidden rounded-2xl bg-gray-100">

                <img
                  src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900"
                  alt="Wireless Earbuds"
                  className="h-72 w-full object-cover transition duration-700 hover:scale-105 sm:h-80 lg:h-96"
                />


                {/* Best Seller */}

                <div className="absolute left-4 top-4 rounded-full bg-gray-950 px-4 py-2 text-xs font-bold text-white shadow-lg">
                  BEST SELLER
                </div>

              </div>


              {/* Product Information */}

              <div className="flex items-center justify-between px-2 pb-1 pt-4">

                {/* Name */}

                <div>

                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Featured Product
                  </p>

                  <h3 className="mt-1 text-lg font-black text-gray-900">
                    Wireless Earbuds
                  </h3>

                </div>


                {/* Price */}

                <div className="text-right">

                  <p className="text-xl font-black text-gray-900">
                    ₹1,499
                  </p>

                  <p className="text-xs text-gray-400 line-through">
                    ₹1,999
                  </p>

                </div>

              </div>

            </div>


            {/* ================= RATING ================= */}

            <div className="absolute left-0 top-1/3 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl sm:-left-5">

              <div className="flex items-center gap-1">

                <span className="text-sm text-yellow-500">
                  ★
                </span>

                <span className="text-sm font-black text-gray-900">
                  4.8
                </span>

              </div>

              <p className="mt-1 text-xs text-gray-400">
                1,200+ Reviews
              </p>

            </div>


            {/* ================= DELIVERY ================= */}

            <div className="absolute -bottom-4 right-0 rounded-2xl border border-gray-100 bg-white px-4 py-3 shadow-xl sm:-right-5">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-black text-blue-600">
                  ✓
                </div>

                <div>

                  <p className="text-xs font-bold text-gray-900">
                    Fast Delivery
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Across India
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;