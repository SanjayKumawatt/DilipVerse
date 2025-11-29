// src/pages/ProductDevelopmentPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, Package, Layers, TestTube2 } from 'lucide-react';
import img from "../assets/about/img.jpg";
import SolutionsSection from '../Components/SolutionsSection';
import ServicesSection from '../Components/ServicesSection';

// Simple Page Header Component
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Product Development
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        From idea to market-ready software, <span className="font-semibold text-orange-600">DilipVerse</span> builds solutions that drive growth.
      </p>
    </div>
  </div>
);

// Key Features Section
const KeyFeatures = () => {
  const features = [
    {
      icon: Layers,
      name: 'UI/UX Design',
      desc: 'Creating intuitive and engaging user interfaces for a seamless experience.'
    },
    {
      icon: Package,
      name: 'Full-Stack Development',
      desc: 'Building robust, scalable applications using modern web and mobile technologies.'
    },
    {
      icon: TestTube2,
      name: 'Quality Assurance',
      desc: 'Comprehensive testing to ensure your product is bug-free, secure, and performant.'
    },
  ];

  return (
    <div className="py-20">
      <h3 className="text-3xl font-extrabold text-blue-900 text-center mb-16">
        Our Development Process
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature) => (
          <div key={feature.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-center">
            <feature.icon className="h-10 w-10 text-orange-600 mx-auto mb-4" />
            <h4 className="text-lg font-bold text-blue-900">{feature.name}</h4>
            <p className="mt-2 text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Call to Action Component
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Have an Idea?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Let's turn your vision into a reality with <span className="font-bold">DilipVerse</span>. Discuss your project with our experts today.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Get in Touch
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// Main Page Component
const ProductDevelopmentPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Image Placeholder */}
            <div>
              <img 
                src={img} 
                alt="Product Development Lifecycle" 
                className="rounded-lg shadow-xl w-full h-full object-cover"
              />
              {/* NOTE: Is placeholder image ko apni image se replace kar dena */}
            </div>

            {/* Right: Service Details */}
            <div>
              <h2 className="text-3xl font-extrabold text-blue-900">
                Transforming Your Ideas into Reality
              </h2>
              <p className="mt-6 text-base text-gray-600 leading-relaxed">
                At <span className="font-bold text-blue-900">DilipVerse</span>, our product development services are designed to guide you through 
                every stage of the product lifecycle, from initial concept and 
                strategy to final launch and post-launch support.
              </p>
              <p className="mt-4 text-base text-gray-600 leading-relaxed">
                We help you convert your vision into high-quality, market-ready 
                software solutions. Our expert team utilizes cutting-edge 
                technologies and agile methodologies to ensure your product not 
                only meets but exceeds user expectations.
              </p>
              
              <ul className="mt-8 space-y-4">
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>Custom Software & App Development</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>Agile & Scrum Methodologies</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                  <span>Dedicated Development Teams</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Key Features Section (Inverted) */}
          <KeyFeatures />
          <ServicesSection/>
          
        </div>
      </section>

      <CallToAction />
    </>
  );
};

export default ProductDevelopmentPage;