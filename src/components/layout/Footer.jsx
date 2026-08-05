import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-3xl text-white font-semibold tracking-[0.25em]">
              AURELIA
            </h2>

            <p className="mt-5 leading-7">
              Luxury real estate crafted for exceptional living.
              Discover premium homes, villas, and penthouses across
              the world's finest locations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl mb-5">
              Quick Links
            </h3>

            <div className="space-y-3">

              <Link to="/" className="block hover:text-white">
                Home
              </Link>

              <Link to="/properties" className="block hover:text-white">
                Properties
              </Link>

              <Link to="/about" className="block hover:text-white">
                About
              </Link>

              <Link to="/contact" className="block hover:text-white">
                Contact
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-xl mb-5">
              Contact
            </h3>

            <p>📍 Palm Jumeirah, Dubai</p>
            <p className="mt-3">📞 +971 50 123 4567</p>
            <p className="mt-3">✉ info@aureliaestates.com</p>
          </div>

          {/* Newsletter */}
          <div>

            <h3 className="text-white text-xl mb-5">
              Newsletter
            </h3>

            <p className="mb-5">
              Get the latest luxury property listings.
            </p>

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white outline-none"
            />

            <button className="w-full mt-4 bg-white text-black py-3 rounded-lg hover:bg-gray-200 transition">
              Subscribe
            </button>

          </div>

        </div>

        <hr className="border-gray-700 my-10" />

        <div className="flex flex-col md:flex-row justify-between items-center">

          <p>
            © 2026 Aurelia Estates. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">

            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">LinkedIn</a>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;