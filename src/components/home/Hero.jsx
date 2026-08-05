import heroImage from "../../assets/images/hero-home.jpg"

function Hero() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-24">

        <p className="text-white/80 uppercase tracking-[0.3em] text-sm mb-5">
          Exceptional Properties. Extraordinary Living.
        </p>

        <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] max-w-4xl">
          FIND YOUR
          <br />
          EXTRAORDINARY
        </h1>

        <p className="text-white/80 text-lg max-w-xl mt-8 leading-relaxed">
          Discover a curated collection of exceptional homes
          in the world's most desirable locations.
        </p>

        <button className="mt-8 bg-white text-black px-8 py-4 text-sm uppercase tracking-wider hover:bg-neutral-200 transition">
          Explore Properties
        </button>

      </div>
    </section>
  )
}

export default Hero