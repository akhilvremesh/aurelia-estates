import categories from "../../data/categories";
import { ArrowRight } from "lucide-react";

function PropertyCategories() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Categories
          </p>

          <h2 className="text-5xl font-light mt-4">
            Browse By Property Type
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Whether you're searching for a modern apartment or a luxury villa,
            explore properties that match your lifestyle.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="bg-white rounded-3xl shadow-md hover:shadow-xl transition duration-300 p-8 group"
              >
                <div className="text-5xl mb-6">
                  <Icon />
                </div>

                <h3 className="text-2xl font-semibold">
                  {category.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {category.count}
                </p>

                <button className="mt-8 flex items-center gap-2 text-black font-medium group-hover:gap-4 transition-all">
                  Explore
                  <ArrowRight size={18} />
                </button>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default PropertyCategories;