// src/pages/ConsultingPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ClipboardList, // Business strategy
  SlidersHorizontal, // Operational excellence
  Landmark, // Financial management
  Users, // Organizational development
  Cog, // IT consulting
  Recycle // Sustainability
} from 'lucide-react';

// --- Reusable FadeCard Component ---
const FadeCard = ({ icon: Icon, title, desc }) => (
  <div className="relative bg-white p-6 rounded-lg shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300">
    {/* Top-Right Curve */}
    <div className="absolute -top-20 -right-20 w-40 h-40 text-cyan-50/40 z-0">
      <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="0" r="100" /></svg>
    </div>
    {/* Bottom-Left Curve */}
    <div className="absolute -bottom-20 -left-20 w-40 h-40 text-pink-50/40 z-0">
      <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="0" cy="100" r="100" /></svg>
    </div>
    {/* Card Content */}
    <div className="relative z-10 flex flex-col flex-grow">
      <Icon className="h-10 w-10 text-blue-900 mb-5" />
      <h3 className="text-lg font-bold text-blue-900">{title}</h3>
      <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
    </div>
  </div>
);

// --- Card data ---
const consultingServicesData = [
  {
    icon: ClipboardList,
    title: "Business Strategy",
    desc: "We help you craft and execute a winning strategy that aligns with your vision and goals. Our services include market analysis, strategic planning, and implementation support."
  },
  {
    icon: SlidersHorizontal,
    title: "Operational Excellence",
    desc: "We assist in optimizing your business processes and workflows to boost efficiency and profitability. This includes process mapping, automation, and change management."
  },
  {
    icon: Landmark,
    title: "Financial Management",
    desc: "We help you manage your finances more effectively, from budgeting to cash flow analysis. Our services cover financial planning, forecasting, and risk management."
  },
  {
    icon: Users,
    title: "Organizational Development",
    desc: "We help you build a strong, agile organization that can adapt to changing markets. This includes organizational design, talent management, and leadership development."
  },
  {
    icon: Cog,
    title: "IT Consulting",
    desc: "We help you leverage technology to enhance your operations and drive innovation. Our services include IT strategy, software selection, cybersecurity, and project management."
  },
  {
    icon: Recycle,
    title: "Sustainability",
    desc: "We help you develop sustainable practices that minimize your environmental footprint, cut costs, and enhance your brand, including strategy, energy efficiency, and reporting."
  }
];

// --- Standard Page Header ---
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Business Consulting
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Strategic insights and expert guidance from <span className="font-semibold text-orange-600">DilipVerse</span> to transform your business.
      </p>
    </div>
  </div>
);

// --- Standard Call to Action ---
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Need Strategic Guidance?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Let <span className="font-bold">DilipVerse</span> expert consultants help you navigate your biggest challenges.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Book Your Consultation
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const ConsultingPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Our Consulting Services
            </h2>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we provide a wide range of consulting services to help you address 
              your most critical business challenges. From strategy to implementation, 
              our team of experts provides practical solutions that deliver 
              measurable results.
            </p>
          </div>

          {/* 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {consultingServicesData.map((service) => (
              <FadeCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                desc={service.desc}
              />
            ))}
          </div>

        </div>
      </section>

      <CallToAction />
    </>
  );
};

export default ConsultingPage;