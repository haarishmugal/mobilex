function WhyChooseUs() {
  const features = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description:
        "Get your mobile accessories delivered quickly and safely across India.",
    },
    {
      icon: "🛡️",
      title: "Premium Quality",
      description:
        "We carefully select reliable products that are made for everyday use.",
    },
    {
      icon: "💰",
      title: "Best Prices",
      description:
        "Enjoy competitive prices without compromising on product quality.",
    },
    {
      icon: "🔒",
      title: "Secure Shopping",
      description:
        "Your shopping experience is designed to be simple, safe and reliable.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-white px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <div className="mx-auto max-w-2xl text-center">

          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
            Everything You Need.
            <span className="block text-blue-600">
              Nothing You Don't.
            </span>
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            We make it easy to find quality mobile accessories
            at prices you'll love.
          </p>

        </div>


        {/* Feature Cards */}

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-gray-100 bg-gray-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-100 hover:bg-white hover:shadow-xl"
            >

              {/* Icon */}

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm transition duration-300 group-hover:scale-110 group-hover:bg-blue-50">
                {feature.icon}
              </div>


              {/* Title */}

              <h3 className="mt-5 text-lg font-black text-gray-900 group-hover:text-blue-600">
                {feature.title}
              </h3>


              {/* Description */}

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {feature.description}
              </p>

            </div>
          ))}

        </div>


        {/* Bottom Banner */}

        <div className="mt-10 overflow-hidden rounded-3xl bg-gray-950">

          <div className="relative px-6 py-10 sm:px-10 lg:px-14">

            {/* Background decoration */}

            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-blue-600/10 blur-3xl" />


            <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

              <div>

                <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
                  MobileX
                </p>

                <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Upgrade your mobile experience.
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                  Discover cases, chargers, cables, audio products
                  and more — all in one place.
                </p>

              </div>


              <a
                href="#products"
                className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-black text-gray-950 transition duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:text-white"
              >
                Shop Products →
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;