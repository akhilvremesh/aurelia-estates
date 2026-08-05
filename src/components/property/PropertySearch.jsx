import { useState } from "react"

function PropertySearch({ onSearch }) {
  const [location, setLocation] = useState("")
  const [type, setType] = useState("")
  const [price, setPrice] = useState("")

  function handleSearch() {
    onSearch({
      location: location,
      type: type,
      price: price,
    })
  }

  return (
    <div className="relative z-20 max-w-6xl mx-auto -mt-12 px-6">
      <div className="bg-white shadow-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Location */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            Location
          </label>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border-b border-gray-300 py-2 outline-none bg-transparent"
          >
            <option value="">Any Location</option>
            <option value="Dubai">Dubai</option>
            <option value="New York">New York</option>
            <option value="Maldives">Maldives</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            Property Type
          </label>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border-b border-gray-300 py-2 outline-none bg-transparent"
          >
            <option value="">All Properties</option>
            <option value="Villa">Villa</option>
            <option value="Penthouse">Penthouse</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
            Price Range
          </label>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border-b border-gray-300 py-2 outline-none bg-transparent"
          >
            <option value="">Any Price</option>
            <option value="under1">Under $1M</option>
            <option value="1to3">$1M - $3M</option>
            <option value="3to5">$3M - $5M</option>
            <option value="5plus">$5M+</option>
          </select>
        </div>

        {/* Search */}
        <div className="flex items-end">
          <button
            onClick={handleSearch}
            className="w-full bg-neutral-900 text-white py-4 uppercase tracking-widest text-sm hover:bg-neutral-700 transition"
          >
            Search Properties
          </button>
        </div>

      </div>
    </div>
  )
}

export default PropertySearch