// src/pages/CloudComputingPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Compass, // Strategy
  CloudUpload, // Migration
  Server, // Infrastructure
  AppWindow, // Application Development
  ShieldCheck // Security
} from 'lucide-react';

// Card data
const cloudServicesData = [
  {
    icon: Compass,
    title: "Cloud Strategy",
    desc: "We help you define your cloud strategy based on your business goals, budget, and tech needs. Our experts help you choose between public, private, or hybrid models."
  },
  {
    icon: CloudUpload,
    title: "Cloud Migration",
    desc: "We help you migrate your applications and data to the cloud securely. Our migration services include assessment, planning, and optimization to minimize downtime."
  },
  {
    icon: Server,
    title: "Cloud Infrastructure",
    desc: "We help you set up and manage your cloud infrastructure, including servers, storage, and networking. Our services are designed for high availability and security."
  },
  {
    icon: AppWindow,
    title: "Cloud Application Development",
    desc: "We help you develop and deploy cloud-native applications. Our services include app design, development, and deployment using platforms like AWS, Azure, and Google Cloud."
  },
  {
    icon: ShieldCheck,
    title: "Cloud Security",
    desc: "We help you ensure the security and compliance of your cloud environment. Our security services include identity management, data encryption, and continuous monitoring."
  }
];

// Simple Page Header Component
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Cloud Computing
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Scalable, Secure, and Efficient Cloud Solutions with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// Call to Action Component
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Ready to Move to the Cloud?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Let <span className="font-bold">DilipVerse's</span> cloud experts guide your migration and optimization strategy.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Talk to an Expert
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// Main Page Component
const CloudComputingPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Our Cloud Services
            </h2>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we provide comprehensive cloud services to help you design, build, 
              and manage a secure and high-performing cloud environment. Whether 
              you're just starting or looking to optimize, we have the expertise 
              to support your journey.
            </p>
          </div>

          {/* 5-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cloudServicesData.map((service) => (
              <div 
                key={service.title}
                className="relative bg-white p-6 rounded-lg shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300"
              >
                {/* Top-Right Curve */}
                <div className="absolute -top-20 -right-20 w-40 h-40 text-cyan-50/40 z-0">
                  <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="100" cy="0" r="100" />
                  </svg>
                </div>
                
                {/* Bottom-Left Curve */}
                <div className="absolute -bottom-20 -left-20 w-40 h-40 text-pink-50/40 z-0">
                  <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="100" r="100" />
                  </svg>
                </div>

                {/* Card Content */}
                <div className="relative z-10 flex flex-col flex-grow">
                  <service.icon className="h-10 w-10 text-blue-900 mb-5" />
                  <h3 className="text-lg font-bold text-blue-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-gray-600 leading-relaxed flex-grow">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <CallToAction />
    </>
  );
};

export default CloudComputingPage;