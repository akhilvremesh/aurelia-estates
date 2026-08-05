import { useParams, Link } from "react-router-dom";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowLeft,
  Check,
} from "lucide-react";

import properties from "../data/properties";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find((item) => item.id === Number(id));

  if (!property) {
    return (
      <div className="text-center py-24">
        <h2 className="text-3xl font-bold">Property Not Found</h2>

        <Link
          to="/properties"
          className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg"
        >
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 pb-20">

      {/* Hero Image */}

      <div className="relative h-[500px]">

        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35"></div>

        <div className="absolute top-10 left-10">

          <Link
            to="/properties"
            className="bg-white px-5 py-3 rounded-full flex items-center gap-2 shadow"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left */}

          <div className="lg:col-span-2">

            <p className="text-gray-500 flex items-center gap-2">
              <MapPin size={18} />
              {property.displayLocation}
            </p>

            <h1 className="text-5xl font-light mt-4">
              {property.title}
            </h1>

            <h2 className="text-4xl font-bold mt-6">
              ${property.price.toLocaleString()}
            </h2>

            {/* Details */}

            <div className="grid grid-cols-3 gap-6 mt-10">

              <div className="bg-white rounded-2xl p-6 shadow text-center">

                <BedDouble className="mx-auto mb-3" />

                <h3 className="font-semibold">
                  {property.beds} Bedrooms
                </h3>

              </div>

              <div className="bg-white rounded-2xl p-6 shadow text-center">

                <Bath className="mx-auto mb-3" />

                <h3 className="font-semibold">
                  {property.baths} Bathrooms
                </h3>

              </div>

              <div className="bg-white rounded-2xl p-6 shadow text-center">

                <Ruler className="mx-auto mb-3" />

                <h3 className="font-semibold">
                  {property.area}
                </h3>

              </div>

            </div>

            {/* Description */}

            <div className="mt-14">

              <h2 className="text-3xl font-semibold mb-5">
                Description
              </h2>

              <p className="text-gray-600 leading-8">
                {property.description}
              </p>

            </div>

            {/* Amenities */}

            <div className="mt-14">

              <h2 className="text-3xl font-semibold mb-6">
                Amenities
              </h2>

              <div className="grid md:grid-cols-2 gap-5">

                {property.amenities.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white p-5 rounded-xl shadow"
                  >
                    <Check className="text-green-600" size={20} />
                    {item}
                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-28">

              <h2 className="text-3xl font-semibold">
                Schedule a Viewing
              </h2>

              <p className="text-gray-500 mt-3 mb-8">
                Our agents will contact you shortly.
              </p>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl p-4 mb-4"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl p-4 mb-4"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl p-4 mb-4"
              />

              <textarea
                rows="4"
                placeholder="Message"
                className="w-full border rounded-xl p-4"
              ></textarea>

              <button className="w-full mt-6 bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition">
                Book Appointment
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default PropertyDetails;