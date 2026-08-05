import { ArrowRight } from "lucide-react";
import services from "../../data/services";

function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Our Services
          </p>

          <h2 className="text-5xl font-light mt-4">
            Exceptional Real Estate Services
          </h2>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            From buying your dream home to managing premium investments,
            Aurelia Estates provides personalized services designed around
            your goals.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="bg-gray-50 rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
              >

                <div className="text-5xl mb-6">
                  <Icon size={40} />
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Services;