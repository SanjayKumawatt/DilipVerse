// src/pages/ServiceNowPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ClipboardList, // Implementation
  Settings, // Customization
  GitMerge, // Integration
  Move, // Migration
  HeartPulse, // Managed Support
  Briefcase // Consulting
} from 'lucide-react';

// Card data
const serviceGridData = [
  {
    icon: ClipboardList,
    title: "Implementation & Deployment",
    desc: "We help organizations deploy ServiceNow modules like ITSM, HRSD, and CSM. Our team ensures a smooth rollout, sets up user roles, and aligns the platform with your processes."
  },
  {
    icon: Settings,
    title: "Customization & Development",
    desc: "Every business has unique needs. We provide end-to-end customization, including workflow tailoring, scripting, and using the App Engine to automate repetitive tasks."
  },
  {
    icon: GitMerge,
    title: "Integration Services",
    desc: "We connect ServiceNow with your existing systems (ERP, CRM, DevOps). This integration allows real-time data flow, reduces manual entry, and enhances visibility."
  },
  {
    icon: Move,
    title: "Migration Services",
    desc: "If you're using a legacy ITSM tool, we facilitate a smooth migration to ServiceNow. We ensure data integrity, minimal downtime, and a seamless transition of assets."
  },
  {
    icon: HeartPulse,
    title: "Managed Support & Administration",
    desc: "We offer comprehensive support to keep your ServiceNow platform running smoothly, including performance monitoring, regular updates, and user support."
  },
  {
    icon: Briefcase,
    title: "Consulting & Strategy",
    desc: "Our consultants help you identify the right modules, design optimal workflows, and create a long-term roadmap. We assess your current processes and provide strategic guidance."
  }
];

// Simple Page Header Component
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        ServiceNow Services
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Streamline your IT operations and unlock enterprise efficiency with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// Call to Action Component
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Optimize Your Operations?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Discover how <span className="font-bold">DilipVerse's</span> ServiceNow experts can transform your business processes.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Schedule a Consultation
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// Main Page Component
const ServiceNowPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Your Complete ServiceNow Partner
            </h2>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we provide a full suite of services from initial strategy and implementation 
              to ongoing support and customization. Our goal is to help you leverage 
              the platform's full potential to automate workflows, improve service delivery, 
              and enhance operational visibility across your entire organization.
            </p>
          </div>

          {/* 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceGridData.map((service) => (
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

export default ServiceNowPage;