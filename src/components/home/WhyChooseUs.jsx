import { Home, Users, TrendingUp } from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      title: "Premium Properties",
      description:
        "Handpicked luxury villas, penthouses, and apartments in the world's most desirable locations.",
      icon: Home,
    },
    {
      title: "Trusted Advisors",
      description:
        "Our experienced consultants guide you through every stage of your real estate journey.",
      icon: Users,
    },
    {
      title: "Best Investment",
      description:
        "We help you find properties that offer exceptional value and long-term growth.",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-light mt-4">
            Experience Excellence
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            We provide an unmatched luxury real estate experience with
            personalized service, market expertise, and exclusive listings.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300"
              >
                <div className="text-5xl mb-6">
                  <Icon size={40} />
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-7">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;