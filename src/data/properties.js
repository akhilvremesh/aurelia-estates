import property1 from "../assets/images/property1.jpeg";
import property2 from "../assets/images/property2.jpeg";
import property3 from "../assets/images/property3.jpeg";

const properties = [
  {
    id: 1,
    title: "The Azure Residence",
    location: "dubai",
    displayLocation: "Palm Jumeirah, Dubai",
    type: "villa",
    price: 4850000,
    beds: 5,
    baths: 6,
    area: "7,200 sq ft",
    image: property1,

    description:
      "An exceptional luxury residence featuring spacious interiors, premium finishes, panoramic sea views, and world-class amenities. Designed for modern luxury living, this villa offers elegance, comfort, and privacy in one of Dubai's most prestigious communities.",

    amenities: [
      "Infinity Swimming Pool",
      "Private Garden",
      "Home Theater",
      "Smart Home Automation",
      "Fully Equipped Gym",
      "3-Car Garage",
    ],
  },

  {
    id: 2,
    title: "Skyline Penthouse",
    location: "newyork",
    displayLocation: "Manhattan, New York",
    type: "apartment",
    price: 2950000,
    beds: 3,
    baths: 4,
    area: "3,500 sq ft",
    image: property2,

    description:
      "Experience luxury living in the heart of Manhattan with breathtaking skyline views, premium interiors, spacious bedrooms, and exclusive resident amenities perfect for modern city life.",

    amenities: [
      "Rooftop Pool",
      "Private Elevator",
      "24/7 Concierge",
      "Fitness Center",
      "Smart Security System",
      "Luxury Parking",
    ],
  },

  {
    id: 3,
    title: "Ocean Breeze Villa",
    location: "malibu",
    displayLocation: "Malibu, California",
    type: "villa",
    price: 6200000,
    beds: 6,
    baths: 7,
    area: "8,900 sq ft",
    image: property3,

    description:
      "A stunning oceanfront villa offering spectacular sunset views, luxurious interiors, spacious outdoor living areas, and exceptional amenities for a truly premium coastal lifestyle.",

    amenities: [
      "Beach Access",
      "Infinity Pool",
      "Private Spa",
      "Wine Cellar",
      "Outdoor Kitchen",
      "Home Cinema",
    ],
  },
];

export default properties;