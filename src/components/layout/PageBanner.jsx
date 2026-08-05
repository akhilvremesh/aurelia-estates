function PageBanner({ title, subtitle }) {
  return (
    <section className="bg-gray-900 text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="uppercase tracking-[0.3em] text-gray-400 text-sm">
          Aurelia Estates
        </p>

        <h1 className="text-5xl font-light mt-4">
          {title}
        </h1>

        <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
          {subtitle}
        </p>

      </div>
    </section>
  );
}

export default PageBanner;