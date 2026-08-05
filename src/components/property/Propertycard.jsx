import { Link } from "react-router-dom";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Heart,
} from "lucide-react";

function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">

      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          loading="lazy"
          src={property.image}
          alt={property.title}
          className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
        />

        {/* Property Type */}

        <span className="absolute top-5 left-5 bg-black text-white px-4 py-2 rounded-full text-sm font-medium">
          {property.type}
        </span>

        {/* Favorite */}

        <button className="absolute top-5 right-5 bg-white p-3 rounded-full shadow hover:bg-red-500 hover:text-white transition">
          <Heart size={18} />
        </button>

      </div>

      {/* Content */}

      <div className="p-6">

        <div className="flex items-center gap-2 text-gray-500 text-sm">

          <MapPin size={16} />

          <span>{property.displayLocation}</span>

        </div>

        <h2 className="text-2xl font-semibold mt-3">
          {property.title}
        </h2>

        <h3 className="text-3xl font-bold mt-5">
          ${property.price.toLocaleString()}
        </h3>

        {/* Details */}

        <div className="flex justify-between mt-6 text-gray-600">

          <div className="flex items-center gap-2">
            <BedDouble size={18} />
            <span>{property.beds} Beds</span>
          </div>

          <div className="flex items-center gap-2">
            <Bath size={18} />
            <span>{property.baths} Baths</span>
          </div>

          <div className="flex items-center gap-2">
            <Ruler size={18} />
            <span>{property.area}</span>
          </div>

        </div>

        <Link
          to={`/property/${property.id}`}
          className="block mt-8 bg-black text-white text-center py-4 rounded-xl hover:bg-gray-800 transition"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}

export default PropertyCard;