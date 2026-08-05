import PropertyCard from "./PropertyCard";
import properties from "../../data/properties";

function PropertyGrid({ search = "" }) {
  const filteredProperties = properties.filter((property) =>
    property.title.toLowerCase().includes(search.toLowerCase()) ||
    property.displayLocation.toLowerCase().includes(search.toLowerCase()) ||
    property.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-light">
          Available Properties
        </h2>

        <p className="text-gray-500">
          {filteredProperties.length} Properties Found
        </p>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow">
          <h3 className="text-2xl font-semibold">
            No Properties Found
          </h3>

          <p className="text-gray-500 mt-3">
            Try searching with a different keyword.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default PropertyGrid;