import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  BrainCircuit, // AI
  Cpu, // Machine learning
  MessageSquare, // NLP
  ScanSearch, // Computer vision
  TrendingUp, // Predictive analytics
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
const aiServicesData = [
  {
    icon: Cpu,
    title: "Machine Learning",
    desc: "DilipVerse's ML solutions use advanced algorithms to analyze data, identify patterns, and make predictions. Businesses can automate processes and gain valuable insights."
  },
  {
    icon: MessageSquare,
    title: "Natural Language Processing",
    desc: "Our NLP solutions enable businesses to understand human language. Businesses can analyze customer feedback, automate support, and gain insights."
  },
  {
    icon: ScanSearch,
    title: "Computer Vision",
    desc: "DilipVerse's computer vision solutions enable businesses to analyze and interpret images and video. Businesses can automate quality control and improve safety."
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    desc: "Our predictive analytics solutions use AI and ML to analyze data and make predictions about future trends. Businesses can make informed decisions."
  }
];

// --- Standard Page Header ---
const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Artificial Intelligence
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
            <span className="font-medium text-gray-600">Artificial Intelligence</span>
          </li>
        </ol>
      </nav>
      <p className="mt-4 text-lg text-gray-600">
        Integrating intelligent solutions to automate and elevate your business with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

// --- Standard Call to Action ---
const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">
        Ready to Implement AI?
      </h2>
      <p className="mt-4 text-lg text-gray-700">
        Let's explore how <span className="font-bold">DilipVerse's</span> Artificial Intelligence can revolutionize 
        your business processes and create a competitive advantage.
      </p>
      <Link
        to="/contact"
        className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300"
      >
        Consult with an AI Expert
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const AIPage = () => {
  return (
    <>
      <PageHeader />

      {/* Main Content & Grid Section */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Intro Text */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="flex items-center justify-center space-x-2">
              <Sparkle className="h-6 w-6 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600 tracking-wider">
                OUR AI CAPABILITIES
              </span>
            </div>
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              At <span className="font-bold text-blue-900">DilipVerse</span>, we harness the power of Artificial Intelligence to build smart 
              solutions that automate tasks, provide deep insights, and create 
              personalized experiences. Explore our core AI services that help 
              you stay ahead of the competition.
            </p>
          </div>
          
          {/* 4-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiServicesData.map((service) => (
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

export default AIPage;