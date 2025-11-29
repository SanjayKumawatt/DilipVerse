import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Code2, Rocket, CheckCircle } from 'lucide-react';

const ProductDevHero = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-gradient-to-br from-blue-50 via-white to-orange-50/30 overflow-hidden">
      
      {/* Background Subtle Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30 -z-10 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-100 rounded-full filter blur-3xl opacity-30 -z-10 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs Navigation */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
            </li>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <li>
              <Link to="/services" className="hover:text-orange-500 transition-colors">Services</Link>
            </li>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <li>
              <span className="font-medium text-blue-900" aria-current="page">Product Development</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="space-y-6 z-10">
            {/* Service Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-sm font-bold tracking-wide uppercase">
              <Code2 className="h-4 w-4" />
              <span>Custom Software Solutions</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Transforming Visions into <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Market-Ready</span> Digital Products
            </h1>

            {/* Subtext */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
              At <strong>DilipVerse</strong>, we don't just write code. We partner with you to design, develop, and deploy scalable software solutions that solve real business challenges and drive growth.
            </p>

            {/* Key Benefit Points */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Agile Methodology</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700 font-medium">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Scalable Architecture</span>
                </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-900 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-orange-500 hover:shadow-orange-500/30 transition-all duration-300 group"
              >
                Start Your Project
                <Rocket className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Custom Tech SVG Illustration */}
          <div className="relative flex justify-center lg:justify-end">
            <svg className="w-full max-w-lg h-auto drop-shadow-xl" viewBox="0 0 500 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Abstract Background shapes */}
              <circle cx="250" cy="200" r="180" fill="#EFF6FF" fillOpacity="0.5"/>
              <circle cx="250" cy="200" r="130" stroke="#DBEAFE" strokeWidth="2" strokeDasharray="8 8"/>
              
              {/* Browser Window Representation */}
              <rect x="50" y="80" width="400" height="240" rx="12" fill="white" stroke="#BFDBFE" strokeWidth="4"/>
              <path d="M50 110 H450" stroke="#BFDBFE" strokeWidth="2"/>
              <circle cx="75" cy="95" r="4" fill="#F87171"/>
              <circle cx="90" cy="95" r="4" fill="#FBBF24"/>
              <circle cx="105" cy="95" r="4" fill="#34D399"/>
              
              {/* Code Block Visuals inside window */}
              <rect x="80" y="130" width="180" height="20" rx="4" fill="#DBEAFE"/>
              <rect x="80" y="160" width="240" height="20" rx="4" fill="#E0F2FE"/>
              <rect x="80" y="190" width="200" height="20" rx="4" fill="#DBEAFE"/>
              <rect x="80" y="230" width="140" height="40" rx="4" fill="#F97316" fillOpacity="0.2"/>
              <rect x="280" y="130" width="140" height="140" rx="8" fill="#EFF6FF" stroke="#BFDBFE"/>
              
              {/* Rocket Launching from code */}
              <g transform="translate(350, 200) rotate(-45)">
                 <Rocket className="h-20 w-20 text-orange-500 drop-shadow-lg" fill="#f97316" />
              </g>
              
              {/* Floating Elements */}
              <Code2 className="absolute top-20 left-20 h-12 w-12 text-blue-600 bg-white p-2 rounded-lg shadow-md animate-bounce" />
              <div className="absolute bottom-10 right-40 bg-white p-3 rounded-xl shadow-lg border border-green-100 flex items-center gap-2">
                 <CheckCircle className="h-6 w-6 text-green-500" />
                 <span className="font-bold text-gray-800">Launch Ready!</span>
              </div>
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductDevHero;