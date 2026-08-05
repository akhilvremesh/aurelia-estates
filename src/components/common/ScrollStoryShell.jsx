import { motion, useScroll, useTransform } from "framer-motion";

function ScrollStoryShell({
  eyebrow,
  title,
  subtitle,
  children,
  backgroundImage,
}) {
  const { scrollYProgress } = useScroll();

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <div className="min-h-screen bg-[#f7f4ee]">

      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 z-50 h-1 w-full origin-left bg-amber-500"
        style={{ scaleX: progress }}
      />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[550px] overflow-hidden">

        {/* Background Image */}
        <motion.div
          className="absolute inset-0"
          style={{
            scale: imageScale,
            y: imageY,
            backgroundImage: `url(${backgroundImage})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end justify-between px-6 pb-20 sm:px-8 lg:px-12">

          <div className="max-w-3xl">

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
              {eyebrow}
            </p>

            <h1 className="text-5xl font-bold leading-tight text-white lg:text-7xl">
              {title}
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-8 text-gray-200">
              {subtitle}
            </p>

          </div>

          <div className="hidden lg:block rounded-3xl border border-white/20 bg-black/30 p-8 backdrop-blur-md">

            <p className="text-sm uppercase tracking-[0.35em] text-amber-400">
              Premium Experience
            </p>

            <h3 className="mt-5 text-3xl font-semibold leading-snug text-white">
              Exceptional
              <br />
              properties,
              <br />
              extraordinary
              <br />
              living.
            </h3>

          </div>

        </div>

      </section>

      {/* Page Content */}
      <main className="relative z-20">
        {children}
      </main>

    </div>
  );
}

export default ScrollStoryShell;