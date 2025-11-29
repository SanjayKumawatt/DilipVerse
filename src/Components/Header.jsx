import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ShieldCheck } from 'lucide-react';
import logo from "../assets/logo.png";


const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Services dropdown ke items jo image mein dikh rahe hain
  const serviceItems = [
    "Product-Development",
    "ServiceNow Services",
    "Cloud-Computing",
    "Microsoft Consulting",
    "Consulting",
    "Building Information Modeling",
    "Software As A Service",
    "Platform As A Service",
    "Internet Of Things",
    "Artificial Intelligence"
  ];

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Link to="/" className="text-2xl font-bold text-gray-800">
              <img src={logo} alt="" className='h-15' />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Home
            </Link>

            <Link to="/about" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-500 font-medium transition-colors focus:outline-none">
                Services
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute left-0 mt-2 w-72 bg-white border border-gray-100 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-50">
                <div className="py-2">
                  {serviceItems.map((item, index) => (
                    <Link
                      key={index}
                      to={`/services/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="block px-4 py-3 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-50 last:border-0 transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/technologies" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Technologies
            </Link>

            {/* Sustainability removed here as requested */}

            <Link to="/contact" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-orange-500 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (Sliding/Dropdown for small screens) */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md">
              Home
            </Link>
            <Link to="/about" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md">
              About Us
            </Link>

            {/* Mobile Services Dropdown */}
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full flex justify-between items-center px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md"
              >
                Services
                <ChevronDown className={`h-4 w-4 transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-1 bg-gray-50 rounded-md mt-1">
                  {serviceItems.map((item, index) => (
                    <Link
                      key={index}
                      to={`/services/${item.toLowerCase().replace(/\s+/g, '-')}`}
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-orange-500"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/technologies" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md">
              Technologies
            </Link>
            <Link to="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md">
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;