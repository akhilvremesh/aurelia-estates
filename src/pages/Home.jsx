import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Services from "../components/home/Services";
import MeetAgents from "../components/home/MeetAgents";
import FeaturedLocations from "../components/home/FeaturedLocations";
import PropertyCategories from "../components/home/PropertyCategories";
import PropertySearch from "../components/property/PropertySearch";
import FeaturedProperties from "../components/property/FeaturedProperties";
import Statistics from "../components/home/Statitics";
import Testimonials from "../components/home/Tesimonials";
import FAQ from "../components/home/FAQ";
import CTA from "../components/home/CTA";

function Home({ filters, setFilters }) {
  return (
    <>
      <Hero />

      <PropertySearch onSearch={setFilters} />

      <FeaturedProperties filters={filters} />

      <WhyChooseUs />

      <Services />

      <MeetAgents />

      <FeaturedLocations />

      <PropertyCategories />

      <Statistics />

      <Testimonials />

      <FAQ />

      <CTA />


    </>
  );
}

export default Home;