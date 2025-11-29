import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Sparkle,
  Layers, // Modernise
  Database, // Big Data
  Settings2, // Tailored
  Box, // Product agnostic
  Network, // Partner ecosystem
  Zap, // Full-scale automation
  AppWindow, // Application development
  RefreshCcw, // DevOps
  TrendingUp, // Scalability
  ShieldCheck // Security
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

// --- Card data (Section 1: Advantages) ---
const advantagesData = [
  {
    icon: Layers,
    title: "Streamline Application Development & Delivery",
    desc: "Modernize and simplify your entire application lifecycle, from development to deployment, with DilipVerse's integrated PaaS."
  },
  {
    icon: Database,
    title: "Services for Mobile, Big Data, & Social",
    desc: "A unified platform that helps businesses manage services for mobile, big data, analytics, and social media interactions seamlessly."
  },
  {
    icon: Settings2,
    title: "Flexible Deployment",
    desc: "Tailored to your unique business needs, with component modules that can be deployed together or individually as required."
  },
  {
    icon: Box,
    title: "Hybrid & Multi-Cloud Integration",
    desc: "A product-agnostic platform that leverages open and secure platforms, integrating seamlessly into hybrid and multi-cloud environments."
  },
  {
    icon: Network,
    title: "Robust Partner Ecosystem",
    desc: "Strong partner offerings backed by years of experience and a network of alliances with the world's leading software vendors."
  },
  {
    icon: Zap,
    title: "Automation & Optimization",
    desc: "Full-scale automation and optimization, with the requisite framework and tools for expediting business transformation."
  }
];

// --- Card data (Section 2: Features) ---
const featuresData = [
  {
    icon: AppWindow,
    title: "Application Development",
    desc: "Our PaaS provides powerful tools and frameworks for building and deploying applications, from programming languages to templates."
  },
  {
    icon: RefreshCcw,
    title: "DevOps Automation",
    desc: "DilipVerse streamlines the development process by providing automation tools for testing, building, and deploying applications."
  },
  {
    icon: TrendingUp,
    title: "Scalability and Availability",
    desc: "Highly scalable and can be scaled up or down based on business needs. We offer load balancing and automatic failover."
  },
  {
    icon: ShieldCheck,
    title: "Security and Compliance",
    desc: "Highly secure and compliant with industry standards. We offer features like encryption and access controls to protect your data."
  }
];

// --- Standard Page Header ---
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Platform As A Service (PaaS)
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        The foundation for building, deploying, and managing modern applications with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// --- Standard Call to Action ---
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Ready to Build on a Modern Platform?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Discover how <span className="font-bold">DilipVerse's</span> PaaS solutions can accelerate your development lifecycle 
        and reduce infrastructure complexity.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Get Started Now
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const PaaSPage = () => {
  return (
    <>
      <PageHeader />

      {/* Section 1: Our PaaS Advantages */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-2">
              <Sparkle className="h-6 w-6 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600 tracking-wider">
                DILIPVERSE PAAS ADVANTAGES
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advantagesData.map((service) => (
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
      
      {/* Section 2: Features */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuresData.map((service) => (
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

export default PaaSPage;