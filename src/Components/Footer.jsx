import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ChevronRight } from 'lucide-react';
import logo from "../assets/logo.png";


const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Company Info & Logo */}
          <div className="space-y-6">
            {/* Logo Section */}
            <div className="flex items-center gap-2">
              <img src={logo} className='h-10' alt="" />
            </div>

            <p className="text-gray-600 leading-relaxed text-sm">
              Driving Growth with Technology. We empower your business with cutting-edge IT solutions, from software development to cloud computing.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Technologies', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-600 hover:text-orange-500 transition-colors flex items-center gap-2 text-sm group"
                  >
                    <ChevronRight className="h-4 w-4 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="group-hover:translate-x-1 transition-transform">{item}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Our Services</h3>
            <ul className="space-y-4">
              {[
                'Product Development', 
                'Cloud Computing', 
                'Microsoft Consulting', 
                'servicenow services', 
                'Consulting',
                'building-information-modeling',
                'software-as-a-service'
              ].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/services/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-600 hover:text-orange-500 transition-colors flex items-center gap-2 text-sm group"
                  >
                     <span className="w-1 h-1 bg-gray-300 rounded-full group-hover:bg-orange-500 transition-colors"></span>
                     {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-6">Contact Us</h3>
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-4 group">
                <div className="mt-1 p-2 bg-orange-50 rounded-full text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  A-266, Triveni Nagar, Gopalpura Bypass, Durgapura, Jaipur, Rajasthan, India, 302018.
                </p>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="p-2 bg-orange-50 rounded-full text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <a href="mailto:info@dilipverse.in" className="text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium">
                  info@dilipverse.in
                </a>
              </div>

              {/* Optional Phone (Image me nahi tha par footer me standard hota hai) */}
              {/* <div className="flex items-center gap-4 group">
                <div className="p-2 bg-orange-50 rounded-full text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Phone className="h-5 w-5" />
                </div>
                <a href="tel:+919876543210" className="text-gray-600 hover:text-orange-500 transition-colors text-sm font-medium">
                  +91 987 654 3210
                </a>
              </div> 
              */}

            </div>
          </div>

        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-100 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 text-center md:text-left">
            &copy; {new Date().getFullYear()} <span className="font-bold text-gray-800">DilipVerse Innovation Pvt. Ltd.</span> All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;