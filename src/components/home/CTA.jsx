import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <p className="uppercase tracking-[0.3em] text-yellow-400 text-sm">
          Start Your Journey
        </p>

        <h2 className="text-5xl font-light mt-6">
          Find Your Dream Home Today
        </h2>

        <p className="max-w-2xl mx-auto mt-6 text-gray-300 text-lg leading-8">
          Explore our exclusive collection of luxury properties and let our
          experienced team help you find the perfect place to call home.
        </p>

        <div className="mt-10 flex justify-center gap-5 flex-wrap">

          <Link
            to="/properties"
            className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-yellow-300 transition"
          >
            Explore Properties
            <ArrowRight size={20} />
          </Link>

          <Link
            to="/contact"
            className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition"
          >
            Contact Us
          </Link>

        </div>

      </div>
    </section>
  );
}

export default CTA;