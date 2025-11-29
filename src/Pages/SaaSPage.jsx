// src/pages/SaaSPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Building2, // ERP
  Users, // CRM
  ClipboardCheck, // Project Management
  MessageSquare, // Collaboration
  ShoppingCart // E-commerce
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
    <div className="relative z-10 flex flex-col flex-grow text-center">
      <Icon className="h-10 w-10 text-blue-900 mb-5 mx-auto" />
      <h3 className="text-lg font-bold text-blue-900">{title}</h3>
      <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
    </div>
  </div>
);

// --- Card data ---
const saasServicesData = [
  {
    icon: Building2,
    title: "Enterprise Resource Planning (ERP)",
    desc: "DilipVerse's ERP solution is a powerful software platform for businesses to manage core functions like accounting, finance, supply chain, and human resources."
  },
  {
    icon: Users,
    title: "Customer Relationship Management (CRM)",
    desc: "Our comprehensive CRM platform helps businesses manage interactions with customers, from lead generation to customer support, boosting retention."
  },
  {
    icon: ClipboardCheck,
    title: "Project Management",
    desc: "Our project management solution is an intuitive tool that helps businesses manage projects, tasks, and resources effectively, from planning to reporting."
  },
  {
    icon: MessageSquare,
    title: "Collaboration and Communication",
    desc: "DilipVerse's collaboration platform is a powerful software solution that helps teams work together more efficiently, from file sharing to video conferencing."
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    desc: "Our e-commerce solution is a comprehensive platform that enables businesses to create and manage online stores, from product listings to payment processing."
  }
];

// --- Standard Page Header ---
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Software As A Service (SaaS)
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Ready-to-use software solutions to power your business operations with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// --- Standard Call to Action ---
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Looking for a Custom SaaS Solution?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Beyond our standard platforms, <span className="font-bold">DilipVerse</span> also builds custom SaaS applications 
        tailored to your unique business needs.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Discuss Your Requirements
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const SaaSPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Our SaaS Platforms
            </h2>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we provide a suite of powerful, scalable, and easy-to-use 
              Software as a Service (SaaS) solutions designed to streamline 
              your business operations, enhance productivity, and drive growth 
              without the complexity of managing hardware.
            </p>
          </div>

          {/* 5-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {saasServicesData.map((service) => (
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

export default SaaSPage;