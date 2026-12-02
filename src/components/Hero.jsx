import Reveal from "./Reveal.jsx";

function Hero() {
  return <section id="home" className="bg-white">
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1fr_.9fr] lg:gap-16 lg:px-8 lg:py-20">
      <Reveal className="max-w-xl">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#087e8b]"><span className="h-1.5 w-1.5 rounded-full bg-[#087e8b]" /> Phone accessories, made easy</p>
        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-.045em] text-[#17212b] sm:text-5xl lg:text-6xl">Everyday accessories for <span className="text-[#087e8b]">your phone.</span></h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-[#66737f] sm:text-lg">Shop phone cases, charging cables, chargers, audio, and more in one place.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#products" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#087e8b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#066b75]">Shop all products <span aria-hidden="true" className="ml-3">&#8594;</span></a>
          <a href="#categories" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#d5dfe3] px-6 text-sm font-bold text-[#17212b] transition-colors hover:border-[#087e8b] hover:text-[#087e8b]">Browse categories</a>
        </div>
        <p className="mt-7 border-t border-[#e3e9ed] pt-4 text-xs font-medium text-[#66737f]">Prices shown in Indian rupees.</p>
      </Reveal>
      <Reveal delay={120} className="relative min-w-0">
        <div className="overflow-hidden bg-[#edf2f4]"><img src="https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=1200&q=85" alt="Wireless earbuds from the MobileX product collection" className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[480px]" /></div>
        <div className="absolute bottom-4 left-4 border border-[#e3e9ed] bg-white p-4 shadow-sm sm:bottom-6 sm:left-6"><p className="text-[10px] font-bold uppercase tracking-widest text-[#66737f]">Explore the collection</p><p className="mt-1 font-[Manrope] text-sm font-bold text-[#17212b]">Audio, power, and protection</p></div>
      </Reveal>
    </div>
  </section>;
}

export default Hero;
