
// src/pages/BIMPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/asdf.jpg"; // BHAI: Yahaan apni sahi image ka path daal lena
import {
  ChevronRight,
  Sparkle,
  Scan, FileText, SquarePen, // Specialization icons
  Wind, DraftingCompass, Network,
  Waypoints, Calculator, Presentation,
  School, Stethoscope, Home, // Expertise icons
  Building, Tractor, Server
} from 'lucide-react';

// --- Reusable Card Components ---

// PLAIN White Card (for Specialization section)
const PlainCard = ({ icon: Icon, title, desc }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 flex flex-col text-center hover:shadow-md hover:border-orange-200 transition-all duration-300 group">
    <Icon className="h-10 w-10 text-blue-900 mb-5 mx-auto group-hover:scale-110 transition-transform duration-300" />
    <h3 className="text-lg font-bold text-blue-900 group-hover:text-orange-600 transition-colors">{title}</h3>
    <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
  </div>
);

// FADE Card (for Expertise section)
const FadeCard = ({ icon: Icon, title, desc }) => (
  <div className="relative bg-white p-6 rounded-lg shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300">
    <div className="absolute -top-20 -right-20 w-40 h-40 text-cyan-50/40 z-0"><svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="0" r="100" /></svg></div>
    <div className="absolute -bottom-20 -left-20 w-40 h-40 text-pink-50/40 z-0"><svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="0" cy="100" r="100" /></svg></div>
    <div className="relative z-10 flex flex-col flex-grow text-center">
      <Icon className="h-10 w-10 text-blue-900 mb-5 mx-auto" />
      <h3 className="text-lg font-bold text-blue-900">{title}</h3>
      <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
    </div>
  </div>
);

// --- Page Sections ---

const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">
        Building Information Modeling (BIM)
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Digitally transforming design, construction, and operations with <span className="font-semibold text-orange-600">DilipVerse</span>.
      </p>
    </div>
  </div>
);

const IntroductionSection = () => (
  <section className="bg-white py-20 sm:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div>
          <img src={img} alt="BIM Scanning" className="w-full h-auto rounded-lg shadow-xl" />
          {/* BHAI: Yahaan image_d94d02.png wali image ka path daalna */}
        </div>
        <div>
          <div className="flex items-center space-x-2"><Sparkle className="h-5 w-5 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">INTRODUCTION</span></div>
          <div className="mt-8 space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-blue-900">Scanning</h2>
              <p className="mt-4 text-gray-600 leading-relaxed"><span className="font-bold text-blue-900">DilipVerse</span> utilizes 3D laser scanning to create a detailed digital snapshot of a physical space, serving purposes like design, progress tracking, or exploring new options.</p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-blue-900">Building Information Modeling</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">A deeply collaborative process that allows all stakeholders to participate in planning, designing, and constructing a building within a single, unified 3D model managed by <span className="font-bold">DilipVerse</span> experts.</p>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-blue-900">As-built Model</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">A laser scanner captures precise 3D scans of real-world project conditions. This data is then integrated into 3D modeling software to generate accurate as-built models.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SpecializationSection = () => {
  const data = [
    { icon: Scan, title: "Scan To BIM", desc: "Capturing existing building data via 3D scanning and converting it into a digital BIM model." },
    { icon: FileText, title: "Paper to 3D CAD", desc: "Converting traditional paper-based drawings into digital 3D models using Computer-Aided Design (CAD) software." },
    { icon: SquarePen, title: "2D CAD to BIM", desc: "The transition from 2D CAD to BIM represents a major evolution in how buildings are designed and managed." },
    { icon: Wind, title: "MEPF Design", desc: "MEPF design for mechanical, electrical, plumbing, and fire protection systems, critical for functionality and comfort." },
    { icon: DraftingCompass, title: "2D Detail Drafting", desc: "Creating detailed technical drawings within a BIM environment, focusing on managing 3D digital models." },
    { icon: Network, title: "BIM Coordination", desc: "Ensuring all elements of a project are properly integrated, clash-free, and aligned with project requirements." },
    { icon: Waypoints, title: "Line Diagrams and Schematics", desc: "Visual representations that streamline processes and improve efficiency during design and construction." },
    { icon: Calculator, title: "Estimation & Scheduling", desc: "Two critical components of construction, both significantly enhanced by Building Information Modeling." },
    { icon: Presentation, title: "Rendering & Walkthrough", desc: "Important visualization techniques used in BIM to communicate design concepts and project details effectively." }
  ];

  return (
    <section className="bg-gray-50 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center space-x-2"><Sparkle className="h-6 w-6 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">OUR SPECIALIZATION</span></div>
          <h2 className="mt-4 text-3xl font-extrabold text-blue-900">Specialized BIM Solutions</h2>
          <p className="mt-4 text-gray-600">At <span className="font-bold">DilipVerse</span>, we specialize in a wide array of BIM services to cover every aspect of your construction lifecycle.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map(item => <PlainCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const ExpertiseSection = () => {
  const data = [
    { icon: School, title: "Education", desc: "Educational institutions can leverage BIM for research, performance, sustainability, and construction methodologies." },
    { icon: Stethoscope, title: "Healthcare", desc: "BIM revolutionizes healthcare infrastructure by integrating precise 3D modeling, enhancing efficiency, and optimizing space." },
    { icon: Home, title: "Residential", desc: "BIM in residential projects enhances collaboration among architects, engineers, and contractors, ensuring efficient planning." },
    { icon: Building, title: "Commercial", desc: "Revolutionize your commercial projects with DilipVerse BIM. Streamline design, collaboration, and efficiency for unmatched results." },
    { icon: Tractor, title: "Infrastructure", desc: "BIM relies on a sophisticated digital infrastructure that integrates various aspects of construction projects." },
    { icon: Server, title: "Data Center & Cleanrooms", desc: "Integrating cutting-edge BIM techniques, our data center designs optimize efficiency and functionality seamlessly." }
  ];

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center space-x-2"><Sparkle className="h-6 w-6 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">EXPERTISE ACROSS SEGMENTS</span></div>
          <h2 className="mt-4 text-3xl font-extrabold text-blue-900">Industry Expertise</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map(item => <FadeCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">Ready to Digitize Your Construction?</h2>
      <p className="mt-4 text-lg text-gray-700">See how <span className="font-bold text-orange-600">DilipVerse</span> BIM services can reduce costs, improve timelines, and enhance quality.</p>
      <Link to="/contact" className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300">
        Request a Demo
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const BIMPage = () => {
  return (
    <>
      <PageHeader />
      <IntroductionSection />
      <SpecializationSection />
      <ExpertiseSection />
      <CallToAction />
    </>
  );
};

export default BIMPage;