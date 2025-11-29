import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import heroImage from '../assets/hero.jpg'; // Apni image ka path lagana

const HeroSection = () => {
  return (
    <section className="relative bg-white pt-10 pb-16 md:pt-20 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="space-y-8 z-10">
            {/* Small Badge */}
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-600 text-sm font-semibold tracking-wide uppercase">

            </div>

            {/* Modified Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.15] tracking-tight">
              Shape Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800">Digital Tomorrow</span> <br />
              with <span className="text-orange-500">DilipVerse</span>
            </h1>

            {/* Modified Subtext (Meaning same, but better words) */}
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
              Empowering businesses with cutting-edge technology. We are your strategic ally in navigating the complex world of IT and innovation.
            </p>

            {/* Feature Points (Optional enhancement) */}
            <div className="flex flex-col sm:flex-row gap-4 text-gray-600 text-sm font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Expert Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Scalable Solutions</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-orange-600 hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1"
              >
                About Us
              </Link>
              
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 border border-gray-200 font-bold text-lg rounded-lg hover:bg-gray-50 hover:text-orange-500 transition-all duration-300 group"
              >
                Our Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Image Area */}
          <div className="relative lg:ml-10">
            {/* Background Decor Elements */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
            
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={heroImage}
                alt="DilipVerse Team working on digital innovation"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;