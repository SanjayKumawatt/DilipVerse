import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Workflow, Briefcase, Sparkles } from 'lucide-react';

const SolutionsSection = () => {
  // कार्ड्स का डेटा एक array में रखा है ताकि कोड साफ़ रहे और एडिट करना आसान हो
  const solutionsData = [
    {
      id: 1,
      icon: Rocket, // Lucide icon component
      title: "Service Offerings",
      description: "We offer Mobile App Development, Web Application Development, Customized Software Solutions, ERP Solutions, Resources on Contract, Business Development services, Offshoring, and Onsite services.",
      hasLink: false,
    },
    {
      id: 2,
      icon: Workflow, // Image wale icon se milta julta icon
      title: "Technologies",
      description: "We use Microsoft technologies, Web Technologies, Cloud based, Mobile App-Native, Android and ios, Database, Cross platform technologies, Design tools, Testing tools.",
      hasLink: true,
      linkText: "View Details",
      linkTo: "/technologies", // Iska route set kar lena
    },
    {
      id: 3,
      icon: Briefcase,
      title: "Industries",
      description: "We cater to various business Verticals like, Healthcare, E-Commerce, Logistics, Textiles, Export/Import, Manufacturing, Fashion, Construction, Finance.",
      hasLink: false,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-orange-500 font-bold text-sm tracking-wider uppercase mb-3">
            <Sparkles className="h-4 w-4" />
            <span>OUR SOLUTIONS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Innovative Solutions for Your Business Needs
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Team of experts specializes in developing comprehensive business and technology strategies that deliver measurable results and a competitive edge.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutionsData.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center border border-gray-100"
            >
              {/* Icon Container */}
              <div className="mb-6 p-4 bg-blue-50 rounded-full text-blue-900">
                <item.icon className="h-10 w-10" strokeWidth={1.5} />
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {item.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                {item.description}
              </p>
              
              {/* Conditional Link (Sirf beech wale card ke liye jaisa image me hai) */}
              {item.hasLink && (
                <Link
                  to={item.linkTo}
                  className="text-orange-500 font-bold hover:text-orange-600 transition-colors inline-flex items-center group"
                >
                  {item.linkText}
                  {/* Optional: Add a small arrow icon on hover */}
                  {/* <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" /> */}
                </Link>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SolutionsSection;