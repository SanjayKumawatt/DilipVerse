import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Wifi, // Device connectivity
  Database, // Data management
  BrainCircuit, // Analytics and ML
  ShieldCheck, // Security
  Settings2, // Customizable
  GitMerge, // Integration
  Sparkle // Added for consistency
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
const iotServicesData = [
  {
    icon: Wifi,
    title: "Device Connectivity",
    desc: "DilipVerse's IoT solution provides a range of connectivity options, from Wi-Fi and Bluetooth to cellular, ensuring your devices and sensors are always connected."
  },
  {
    icon: Database,
    title: "Data Management",
    desc: "Our solution enables businesses to collect, store, and analyze their data in real-time, providing the insights needed to make informed decisions."
  },
  {
    icon: BrainCircuit,
    title: "Analytics and Machine Learning",
    desc: "DilipVerse's IoT solution includes powerful analytics and ML tools that enable businesses to gain deeper insights, automate processes, and optimize operations."
  },
  {
    icon: ShieldCheck,
    title: "Security and Compliance",
    desc: "Our solution is highly secure and compliant with industry standards. We offer security features like encryption and access controls to protect your data."
  },
  {
    icon: Settings2,
    title: "Customizable Solutions",
    desc: "We understand that each business has unique needs. DilipVerse offers customizable solutions tailored to the specific requirements of each client."
  },
  {
    icon: GitMerge,
    title: "Integration with Existing Systems",
    desc: "Our IoT solution can seamlessly integrate with your existing systems, making it easy to deploy. We can integrate with your ERP, CRM, or other business systems."
  }
];

// --- Standard Page Header ---
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Internet of Things
      </h1>
      <nav className="mt-4 flex justify-center" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-gray-700">Home</Link>
          </li>
          <li>
            <ChevronRight className="h-4 w-4" />
          </li>
          <li>
            <span className="font-medium text-gray-600">Internet of Things</span>
          </li>
        </ol>
      </nav>
      <p className="mt-4 text-lg text-gray-600">
        Connect, monitor, and control your devices effortlessly with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// --- Standard Call to Action ---
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Connect Your Business with IoT
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Discover how <span className="font-bold">DilipVerse's</span> IoT solutions can provide real-time insights, 
        automate processes, and create new value for your business.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Speak to an IoT Expert
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const IoTPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-2">
              <Sparkle className="h-6 w-6 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600 tracking-wider">
                OUR IOT SOLUTIONS
              </span>
            </div>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we help you unlock the power of connected devices 
              to drive efficiency and innovation across your organization.
            </p>
          </div>

          {/* 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {iotServicesData.map((service) => (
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

export default IoTPage;