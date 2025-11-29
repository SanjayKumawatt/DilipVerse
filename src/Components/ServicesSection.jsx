import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Lightbulb, Users, Telescope, Puzzle, 
  Box, Cloud, ShieldCheck, Briefcase, Building2, AppWindow, Server 
} from 'lucide-react';

const ServicesSection = () => {
  
  // Circle Graphic Data
  const features = [
    { label: 'Innovative', icon: Lightbulb, color: 'bg-red-400', hover: 'hover:bg-red-500' },
    { label: 'Experienced', icon: Users, color: 'bg-yellow-400', hover: 'hover:bg-yellow-500' },
    { label: 'Visionary', icon: Telescope, color: 'bg-blue-400', hover: 'hover:bg-blue-500' },
    { label: 'Collective', icon: Puzzle, color: 'bg-green-400', hover: 'hover:bg-green-500' },
  ];

  // Services Cards Data
  const services = [
    {
      title: 'Product-Development',
      desc: 'Our team helps you convert your ideas into high-quality, market-ready software solutions with our comprehensive development services.',
      icon: Box,
      link: '/services/product-development'
    },
    {
      title: 'Cloud-Computing',
      desc: 'Leverage the power of the cloud. We\'ll help you migrate your applications and data with ongoing support for scalability and security.',
      icon: Cloud,
      link: '/services/cloud-computing'
    },
    {
      title: 'ServiceNow',
      desc: 'We provide end-to-end ServiceNow implementation, customization, and support to streamline your IT operations and improve efficiency.',
      icon: ShieldCheck, // Using Shield as proxy for security/IT ops
      link: '/services/servicenow'
    },
    {
      title: 'Consulting',
      desc: 'Our expert consultants provide strategic insights to help your organization achieve its goals, leveraging our deep industry knowledge.',
      icon: Briefcase,
      link: '/services/consulting'
    },
    {
      title: 'BIM',
      desc: 'Our Building Information Modeling (BIM) platform offers integrated tools for architects, engineers, and builders to optimize resource allocation.',
      icon: Building2,
      link: '/services/bim'
    },
    {
      title: 'SaaS',
      desc: 'Our Software as a Service (SaaS) solutions provide a scalable and efficient way to deploy applications without managing infrastructure.',
      icon: AppWindow,
      link: '/services/saas'
    },
    {
      title: 'PaaS',
      desc: 'Our Platform as a Service (PaaS) provides a robust foundation for building and running applications, helping you accelerate development.',
      icon: Server,
      link: '/services/paas'
    }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Top Section: Circle Diagram & Intro Text --- */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-20">
          
          {/* Left: The Improved Custom Circle */}
          <div className="flex-shrink-0 relative w-80 h-80 sm:w-96 sm:h-96">
            {/* The 4 Quadrants Container */}
            <div className="absolute inset-0 rounded-full overflow-hidden shadow-2xl flex flex-wrap">
              {/* Quadrant 1: Innovative (Top Left) */}
              <div className="w-1/2 h-1/2 bg-red-400 flex flex-col items-center justify-center text-white p-4 transition-all duration-300 hover:bg-red-500 hover:scale-105 origin-bottom-right cursor-default group">
                <Lightbulb className="w-8 h-8 mb-1 group-hover:rotate-12 transition-transform" />
                <span className="font-bold text-sm sm:text-base">Innovative</span>
              </div>
              
              {/* Quadrant 2: Experienced (Top Right) */}
              <div className="w-1/2 h-1/2 bg-yellow-400 flex flex-col items-center justify-center text-white p-4 transition-all duration-300 hover:bg-yellow-500 hover:scale-105 origin-bottom-left cursor-default group">
                <Users className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-sm sm:text-base text-shadow">Experienced</span>
              </div>

              {/* Quadrant 3: Visionary (Bottom Left) */}
              <div className="w-1/2 h-1/2 bg-blue-500 flex flex-col items-center justify-center text-white p-4 transition-all duration-300 hover:bg-blue-600 hover:scale-105 origin-top-right cursor-default group">
                <Telescope className="w-8 h-8 mb-1 group-hover:-translate-y-1 transition-transform" />
                <span className="font-bold text-sm sm:text-base">Visionary</span>
              </div>

              {/* Quadrant 4: Collective (Bottom Right) */}
              <div className="w-1/2 h-1/2 bg-green-500 flex flex-col items-center justify-center text-white p-4 transition-all duration-300 hover:bg-green-600 hover:scale-105 origin-top-left cursor-default group">
                <Puzzle className="w-8 h-8 mb-1 group-hover:animate-pulse" />
                <span className="font-bold text-sm sm:text-base">Collective</span>
              </div>
            </div>

            {/* Center Logo Bubble */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white w-24 h-24 rounded-full shadow-lg flex items-center justify-center z-10 border-4 border-gray-50">
               <div className="text-center leading-none">
                 <span className="block text-2xl font-black text-gray-800">DV</span>
                 <span className="block text-[0.6rem] font-bold text-orange-500 tracking-wider">TECH</span>
               </div>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="text-left lg:w-1/2">
            <div className="flex items-center gap-2 text-orange-500 font-bold text-sm tracking-wider uppercase mb-4">
              <span className="w-8 h-[2px] bg-orange-500"></span>
              <span>Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Tailored <span className="text-blue-700">IT Solutions</span> for Your Unique Business Goals
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              We offer a diverse portfolio of expert IT services designed to drive innovation. Our team collaborates with clients to understand their unique challenges and opportunities, creating robust solutions that deliver real-world value.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We leverage new technologies to enhance security and performance, providing the expertise you need for success.
            </p>
          </div>
        </div>

        {/* --- Bottom Section: Service Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-8 shadow-md border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col"
            >
              {/* Icon */}
              <div className="mb-6 inline-block p-3 bg-blue-50 rounded-lg text-blue-600 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <service.icon className="h-8 w-8" strokeWidth={1.5} />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                {service.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                {service.desc}
              </p>
              
              {/* Read More Link */}
              <Link 
                to={service.link} 
                className="inline-flex items-center text-orange-500 font-semibold hover:text-orange-600 transition-colors mt-auto"
              >
                Read More 
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;