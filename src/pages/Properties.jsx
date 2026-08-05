import { useState } from "react";

import ScrollStoryShell from "../components/common/ScrollStoryShell";
import PropertyGrid from "../components/property/PropertyGrid";
import propertiesHero from "../assets/images/hero-home.jpg";

function Properties() {
  const [search, setSearch] = useState("");

  return (
    <ScrollStoryShell
      eyebrow="Featured Properties"
      title="Discover homes shaped for modern living."
      subtitle="Explore a curated collection of luxury residences, refined retreats, and elevated investments."
      backgroundImage={propertiesHero}
    >
      <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          {/* Top Bar */}

          <div className="bg-white rounded-2xl shadow-md p-6 mb-12">

            <div className="grid md:grid-cols-4 gap-5">

              <input
                type="text"
                placeholder="Search property..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
              />

              <select className="border rounded-xl px-4 py-3">
                <option>Property Type</option>
                <option>Villa</option>
                <option>Apartment</option>
                <option>Penthouse</option>
              </select>

              <select className="border rounded-xl px-4 py-3">
                <option>Price Range</option>
                <option>Under $500K</option>
                <option>$500K - $1M</option>
                <option>Above $1M</option>
              </select>

              <select className="border rounded-xl px-4 py-3">
                <option>Sort By</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>

            </div>

          </div>

          <PropertyGrid search={search} />

        </div>

      </section>
    </ScrollStoryShell>
  );
}

export default Properties;