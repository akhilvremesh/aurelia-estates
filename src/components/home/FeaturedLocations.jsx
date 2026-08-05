import { ArrowRight } from "lucide-react";
import locations from "../../data/locations";

function FeaturedLocations() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Explore Locations
          </p>

          <h2 className="text-5xl font-light mt-4">
            Find Luxury Homes Worldwide
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Explore premium properties in the world's most desirable
            destinations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {locations.map((location) => (
            <div
              key={location.id}
              className="relative overflow-hidden rounded-3xl group h-[350px]"
            >
              <img
                src={location.image}
                alt={location.city}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/45"></div>

              <div className="absolute bottom-8 left-8 text-white">

                <h3 className="text-4xl font-light">
                  {location.city}
                </h3>

                <p className="mt-2 text-gray-200">
                  {location.properties}
                </p>

                <button className="flex items-center gap-2 mt-6 border border-white px-5 py-3 rounded-full hover:bg-white hover:text-black transition">
                  View Properties
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedLocations;