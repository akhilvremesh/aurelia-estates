import PropertyCard from "./PropertyCard";
import properties from "../../data/properties";

function FeaturedProperties({ filters }) {

  const filteredProperties = properties.filter((property) => {

    // Location
    const locationMatch =
      !filters.location ||
      property.location === filters.location

    // Property type
    const typeMatch =
      !filters.type ||
      property.type === filters.type

    // Price
    let priceMatch = true

    if (filters.price === "under1") {
      priceMatch = property.price < 1000000
    }

    if (filters.price === "1to3") {
      priceMatch =
        property.price >= 1000000 &&
        property.price <= 3000000
    }

    if (filters.price === "3to5") {
      priceMatch =
        property.price >= 3000000 &&
        property.price <= 5000000
    }

    if (filters.price === "5plus") {
      priceMatch = property.price >= 5000000
    }

    return locationMatch && typeMatch && priceMatch
  })

  return (
    <section className="py-28 px-6 bg-white">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between md:items-end mb-14">

          <div>
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm mb-4">
              Exclusive Collection
            </p>

            <h2 className="text-4xl md:text-5xl font-light">
              Featured Properties
            </h2>
          </div>

          <button className="mt-6 md:mt-0 text-sm uppercase tracking-widest border-b border-black pb-1">
            View All Properties
          </button>

        </div>

        {/* Properties */}
        {filteredProperties.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}

          </div>

        ) : (

          <div className="text-center py-20">
            <h3 className="text-2xl font-light">
              No properties found
            </h3>

            <p className="text-gray-500 mt-2">
              Try changing your search filters.
            </p>
          </div>

        )}

      </div>
    </section>
  )
}

export default FeaturedProperties