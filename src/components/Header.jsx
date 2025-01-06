import React, { useState } from "react";

const Header = () => {
  // State to manage mobile menu visibility
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle function for mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-gradient-to-r from-indigo-600 via-teal-500 to-teal-300 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo or School Name */}
        <div className="text-4xl font-extrabold tracking-wide">
          <a href="/" className="hover:text-gray-200 transition duration-300">
            PIC Liyakhal
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-8">
          <a
            href="#home"
            className="hover:text-teal-200 transition duration-300 text-lg font-medium"
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:text-teal-200 transition duration-300 text-lg font-medium"
          >
            About Us
          </a>
          <a
            href="#admission"
            className="hover:text-teal-200 transition duration-300 text-lg font-medium"
          >
            Admissions
          </a>
          <a
            href="#contact"
            className="hover:text-teal-200 transition duration-300 text-lg font-medium"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-teal-400"
          onClick={toggleMobileMenu}
          aria-label="Open Menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            ></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <nav className="md:hidden bg-teal-600 text-white shadow-lg rounded-lg mb-2">
          <ul className="flex flex-col items-center space-y-6 py-6">
            <li>
              <a
                href="#home"
                className="hover:text-teal-200 transition duration-300 text-xl font-semibold"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-teal-200 transition duration-300 text-xl font-semibold"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#admission"
                className="hover:text-teal-200 transition duration-300 text-xl font-semibold"
              >
                Admissions
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-teal-200 transition duration-300 text-xl font-semibold"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
