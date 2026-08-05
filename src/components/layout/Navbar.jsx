import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";

  const navbarStyle =
    isHome && !scrolled
      ? "bg-transparent text-white"
      : "bg-white text-black shadow-md";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navbarStyle}`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <Link
            to="/"
            className="text-2xl font-bold tracking-widest"
          >
            AURELIA
          </Link>

          {/* Desktop */}

          <nav className="hidden md:flex items-center gap-10">

            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-yellow-500"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/properties"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-yellow-500"
              }
            >
              Properties
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-yellow-500"
              }
            >
              About
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-yellow-500"
              }
            >
              Contact
            </NavLink>

          </nav>

          {/* Desktop Button */}

          <Link
            to="/properties"
            className="hidden md:block bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition"
          >
            Explore
          </Link>

          {/* Mobile Button */}

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="md:hidden bg-white text-black shadow-lg">

          <div className="flex flex-col p-6 gap-6">

            <NavLink to="/">Home</NavLink>

            <NavLink to="/properties">Properties</NavLink>

            <NavLink to="/about">About</NavLink>

            <NavLink to="/contact">Contact</NavLink>

            <Link
              to="/properties"
              className="bg-black text-white text-center py-3 rounded-xl"
            >
              Explore Properties
            </Link>

          </div>

        </div>
      )}
    </header>
  );
}

export default Navbar;