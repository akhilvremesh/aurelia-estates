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
  const opacity = useTransform(scrollYProgress, [0, 0.2], [0.45, 1]);
  const y = useTransform(scrollYProgress, [0, 0.25], [32, 0]);
  const heroBackground = useTransform(scrollYProgress, [0, 1], [
    "linear-gradient(135deg, #f3f9f2 0%, #dceee0 35%, #c2dfc8 70%, #a8d0b2 100%)",
    "linear-gradient(135deg, #eaf7eb 0%, #cfe8d3 35%, #b6d9bc 70%, #8fbf9b 100%)",
  ]);
  const accentOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.18]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 24]);
  const imageBlur = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.92, 0.95, 1]);

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-slate-900">
      <motion.div
        className="fixed left-0 top-0 z-50 h-1.5 w-full origin-left bg-amber-500"
        style={{ scaleX: progress }}
      />

      <motion.section
        className="relative overflow-hidden px-6 py-24 text-white sm:px-8 lg:px-12"
        style={{
          opacity,
          y,
          background: heroBackground,
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
            scale: imageScale,
            y: imageY,
            filter: `blur(${imageBlur}px)`,
            opacity: imageOpacity,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.7),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.08),_transparent_24%),linear-gradient(120deg,_rgba(255,255,255,0.45)_0%,_rgba(255,255,255,0.12)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(255,255,255,0.2)_0%,_transparent_25%,_transparent_75%,_rgba(255,255,255,0.14)_100%)]" />
        <motion.div
          className="absolute -left-10 top-10 h-64 w-64 rounded-full blur-3xl"
          style={{ backgroundColor: `rgba(16, 185, 129, ${accentOpacity})` }}
        />
        <motion.div
          className="absolute bottom-0 right-0 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: `rgba(45, 212, 191, ${accentOpacity})` }}
        />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-700">
              {eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-black sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-700 sm:text-xl">
              {subtitle}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-900/10 bg-white/80 px-6 py-5 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-700">
              Scroll journey
            </p>
            <p className="mt-2 text-2xl font-semibold text-black">
              Narrative-led experience, designed for clarity.
            </p>
          </div>
        </div>
      </motion.section>

      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default ScrollStoryShell;
