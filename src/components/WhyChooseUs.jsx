import Reveal from "./Reveal.jsx";

function WhyChooseUs() {
  const features = [
    {
      icon: "✓",
      title: "Premium Quality",
      description:
        "We carefully select high-quality mobile accessories built to last.",
    },
    {
      icon: "⚡",
      title: "Fast Delivery",
      description:
        "Get your favorite accessories delivered quickly and safely.",
    },
    {
      icon: "↻",
      title: "Easy Returns",
      description:
        "Not satisfied? Enjoy a simple and hassle-free return experience.",
    },
    {
      icon: "♡",
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We're always here to help.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-4 py-20 sm:py-24 lg:px-8"
    >
      {/* Background Decorations */}

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#f7f5f0] blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-[#ebe8e1] opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================= HEADING ================= */}

        <Reveal className="mx-auto mb-14 max-w-2xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f7f5f0] px-5 py-2.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#171717]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gray-600">
              Why Choose Us
            </span>
          </div>

          <h2 className="font-serif text-4xl font-bold tracking-tight text-[#171717] sm:text-5xl lg:text-6xl">
            Built Around{" "}
            <span className="italic">You.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Everything we do is focused on giving you a better mobile
            accessory shopping experience.
          </p>

        </Reveal>


        {/* ================= FEATURES ================= */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => (

            <Reveal
              key={feature.title}
              className="h-full"
              delay={index * 100}
            >

              <div className="group h-full rounded-[1.5rem] border border-black/5 bg-[#f7f5f0] p-7 transition-all duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_25px_60px_rgba(0,0,0,0.10)]">

                {/* Icon */}

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#171717] text-xl text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {feature.icon}
                </div>

                {/* Title */}

                <h3 className="mt-6 font-serif text-xl font-bold text-[#171717]">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {feature.description}
                </p>

              </div>

            </Reveal>

          ))}

        </div>


        {/* ================= BOTTOM STATEMENT ================= */}

        <Reveal className="mt-12">

          <div className="rounded-[2rem] bg-[#171717] px-6 py-10 text-center text-white shadow-[0_25px_70px_rgba(0,0,0,0.15)] sm:px-10">

            <h3 className="font-serif text-2xl font-bold sm:text-3xl">
              Your Mobile. Your Style.
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-400">
              Discover accessories that combine style, functionality and
              quality to make every day better.
            </p>

          </div>

        </Reveal>

      </div>
    </section>
  );
}

export default WhyChooseUs;