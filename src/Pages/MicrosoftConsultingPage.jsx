// src/pages/MicrosoftConsultingPage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import img from "../assets/micro/img1.jpg";
import img2 from "../assets/micro/img2.png";
import img3 from "../assets/micro/img3.png";
import img4 from "../assets/micro/img4.png";
import {
  Sparkle,
  ChevronRight,
  ArrowRight,
  Cloud,
  Database,
  Building,
  BarChart3,
  Share2,
  Settings,
  ShieldCheck,
  Zap,
  Gauge,
  DatabaseZap,
  Globe,
  LayoutGrid,
  ClipboardList,
  RefreshCcw,
  CloudUpload,
  UserCheck,
  Wrench,
  Search
} from 'lucide-react';

// --- Reusable Card Components ---

// Card with CURVED background (from ServicesSection)
const CurvedCard = ({ icon: Icon, title, desc, href }) => (
  <div className="relative bg-white border border-gray-100 rounded-lg shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300">
    <div className="p-6 pb-8 z-10 flex flex-col flex-grow">
      <Icon className="h-10 w-10 text-blue-900 mb-5" />
      <h3 className="text-lg font-bold text-blue-900">{title}</h3>
      <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
      {href && (
        <Link 
          to={href} 
          className="mt-5 text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center"
        >
          Read More
          <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      )}
    </div>
    <div className="absolute bottom-0 left-0 w-full h-24 text-cyan-50/60 z-0">
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-full" fill="currentColor">
        <path d="M0,10 C40,20 60,0 100,10 L100,20 L0,20 Z" />
      </svg>
    </div>
  </div>
);

// Card with FADE background (from ServiceNowPage)
const FadeCard = ({ icon: Icon, title, desc }) => (
  <div className="relative bg-white p-6 rounded-lg shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
    <div className="absolute -top-20 -right-20 w-40 h-40 text-cyan-50/40 z-0">
      <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="0" r="100" /></svg>
    </div>
    <div className="absolute -bottom-20 -left-20 w-40 h-40 text-pink-50/40 z-0">
      <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="0" cy="100" r="100" /></svg>
    </div>
    <div className="relative z-10 flex flex-col flex-grow">
      <Icon className="h-10 w-10 text-blue-900 mb-5" />
      <h3 className="text-lg font-bold text-blue-900">{title}</h3>
      <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
    </div>
  </div>
);

// PLAIN White Card (for Azure section)
const PlainCard = ({ icon: Icon, title, desc }) => (
  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col text-center hover:border-orange-200 transition-colors duration-300">
    <Icon className="h-10 w-10 text-blue-900 mb-5 mx-auto" />
    <h3 className="text-lg font-bold text-blue-900">{title}</h3>
    <p className="mt-2 text-gray-600 leading-relaxed flex-grow">{desc}</p>
  </div>
);

// --- Page Sections ---

const PageHeader = () => (
  <div className="bg-gradient-to-b from-blue-50 to-white pt-28 pb-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-5xl font-extrabold text-blue-900">Microsoft Consulting</h1>
      <p className="mt-4 text-lg text-gray-600">Unlock the full potential of Microsoft technologies with <span className="font-semibold text-orange-600">DilipVerse</span>.</p>
    </div>
  </div>
);

const ConsultingIntro = () => (
  <section className="bg-white py-20 sm:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div>
          <img src={img} alt="Microsoft Consulting" className="w-full h-auto rounded-xl shadow-lg" />
        </div>
        <div>
          <div className="flex items-center space-x-2"><Sparkle className="h-5 w-5 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">MICROSOFT CONSULTING SERVICES</span></div>
          <p className="mt-4 text-gray-600">Discover Microsoft tech's potential with <span className="font-bold text-blue-900">DilipVerse's</span> expert guidance. We offer tailored solutions to boost operations and ensure seamless integration across your enterprise.</p>
          <div className="mt-12 space-y-8">
            <div><h3 className="text-2xl font-bold text-blue-900">Strategic Planning</h3><p className="mt-2 text-gray-600">Aligning Microsoft solutions with your unique business goals.</p></div>
            <div><h3 className="text-2xl font-bold text-blue-900">Implementation</h3><p className="mt-2 text-gray-600">Seamless deployment of Microsoft tools and platforms by our certified experts.</p></div>
            <div><h3 className="text-2xl font-bold text-blue-900">Optimization</h3><p className="mt-2 text-gray-600">Enhancing performance to maximize your Microsoft investment.</p></div>
            <div><h3 className="text-2xl font-bold text-blue-900">Support and Training</h3><p className="mt-2 text-gray-600">Ongoing support and training to empower your team.</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServiceOverview = () => {
  const data = [
    { icon: Cloud, title: "Cloud Services", desc: "Explore Microsoft Cloud Services for limitless opportunities. Empower your business with scalable, secure solutions.", href: "/services/cloud-computing" },
    { icon: Database, title: "Data Base Management", desc: "Unleash your data's potential with Microsoft Data Management, optimizing operations for business growth.", href: "/services/database" },
    { icon: Building, title: "Enterprise Solutions", desc: "Empower your enterprise with Microsoft's scalable, secure solutions, driving business forward.", href: "/services/enterprise" },
    { icon: BarChart3, title: "Business Intelligence & Analytics", desc: "Elevate your business with Microsoft's BI & Analytics solutions, unlocking insights for growth.", href: "/services/bi" },
    { icon: Share2, title: "Microsoft SharePoint", desc: "Top-tier SharePoint solutions, spanning consultation, migration, and support, tailored to your industry.", href: "/services/sharepoint" }
  ];
  return (
    <section className="bg-gray-50 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto"><div className="flex items-center justify-center space-x-2"><Sparkle className="h-6 w-6 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">OUR SERVICES</span></div><h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-blue-900">Unleash Your Business Potential with Innovative Microsoft Solutions</h2><p className="mt-6 text-md md:text-lg text-gray-600">Maximize your capabilities with <span className="font-bold">DilipVerse's</span> advanced Microsoft solutions. We excel in operations, guaranteeing your triumph in a competitive market.</p></div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map(item => <CurvedCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const PowerAppsSection = () => {
  const data = [
    { icon: LayoutGrid, title: "Power Apps", desc: "Build, manage, and scale custom low-code apps tailored to your business, running seamlessly across iOS, Android, and web." },
    { icon: BarChart3, title: "Power BI", desc: "Unify data from various sources and gain actionable insights for informed decision-making with interactive dashboards." },
    { icon: RefreshCcw, title: "Power Automate", desc: "Automate repetitive business workflows, discover new opportunities, and enable your employees to focus on critical tasks." },
    { icon: ClipboardList, title: "Power Pages", desc: "Quickly design, configure, and launch engaging, impactful websites that deliver a seamless experience for all users." }
  ];
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div><img src={img2} alt="Power Apps" className="w-full h-auto rounded-xl shadow-lg" /></div>
          <div><div className="flex items-center space-x-2"><Sparkle className="h-5 w-5 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">MICROSOFT POWER APPS</span></div><h2 className="mt-4 text-3xl font-extrabold text-blue-900">Microsoft Power Apps</h2><p className="mt-6 text-gray-600">Unlock the full potential of Microsoft Power Platform. <span className="font-bold text-blue-900">DilipVerse</span> experts help you leverage Power Apps, Power BI, and Power Automate for custom apps, data visualization, and enterprise automation.</p></div>
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map(item => <FadeCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const AzureSqlSection = () => {
  const data = [
    { icon: DatabaseZap, title: "Scalable Data Storage", desc: "Discover how Azure SQL Database offers flexible, protected, and dependable storage for your valuable client data." },
    { icon: Gauge, title: "High Performance", desc: "Gain an edge with our top-tier database services, delivering swift data access and processing for enhanced client satisfaction." },
    { icon: ShieldCheck, title: "Data Security & Compliance", desc: "By harnessing Azure's powerful security, <span className='font-semibold'>DilipVerse</span> guarantees data security and compliance with industry standards." },
    { icon: Zap, title: "Built-in Intelligence", desc: "Discover how Azure SQL Database leverages its built-in intelligence, offering valuable features like query performance insights." },
    { icon: Globe, title: "Global Availability", desc: "With Azure's expansive reach, clients enjoy effortless access to their databases from any corner of the globe." },
    { icon: Search, title: "Advanced Analytics", desc: "Our software leverages Azure SQL Database to provide advanced analytics, offering real-time insights and machine learning." }
  ];
  return (
    <section className="bg-gray-50 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div><img src={img3} alt="Azure SQL" className="w-full h-auto rounded-xl shadow-lg" /></div>
          <div><div className="flex items-center space-x-2"><Sparkle className="h-5 w-5 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">MICROSOFT DATA BASE SERVICES</span></div><h2 className="mt-4 text-3xl font-extrabold text-blue-900">Azure SQL Data Base</h2><p className="mt-6 text-gray-600">Maximize your business's potential with Azure SQL Database. Harness industry-leading security to unlock the full power of your data with <span className="font-bold">DilipVerse</span>.</p></div>
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item) => (
            <div key={item.title} className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col text-center hover:border-orange-200 transition-colors duration-300">
                <item.icon className="h-10 w-10 text-blue-900 mb-5 mx-auto" />
                <h3 className="text-lg font-bold text-blue-900">{item.title}</h3>
                {/* Check for dangerouslySetInnerHTML if description contains HTML tags, otherwise simple p tag */}
                <p className="mt-2 text-gray-600 leading-relaxed flex-grow" dangerouslySetInnerHTML={{ __html: item.desc }}></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MsSqlSection = () => {
  const data = [
    { icon: Wrench, title: "Database Design and Development", desc: "Crafting efficient and scalable database solutions tailored to your unique requirements for performance." },
    { icon: RefreshCcw, title: "Data Migration and Integration", desc: "Seamlessly transferring data from legacy systems or other platforms to Microsoft SQL Server." },
    { icon: Gauge, title: "Performance and Optimization", desc: "Refining SQL Server settings, streamlining queries, and implementing strategic indexing to boost speed." },
    { icon: BarChart3, title: "Business Intelligence and Reporting", desc: "Harness the power of SQL Server Reporting Services (SSRS) and SQL Server Analysis Services (SSAS)." },
    { icon: UserCheck, title: "Database Maintenance and Support", desc: "Offering ongoing monitoring, maintenance, and support services to ensure the stability and security." },
    { icon: CloudUpload, title: "Cloud Migration and Management", desc: "Helping clients transition their on-premise SQL Server databases to Microsoft Azure SQL Database." }
  ];
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div><img src={img4} alt="MS SQL" className="w-full h-auto rounded-xl shadow-lg" /></div>
          <div><div className="flex items-center space-x-2"><Sparkle className="h-5 w-5 text-orange-600" /><span className="text-sm font-semibold text-orange-600 tracking-wider">MICROSOFT DATA BASE SERVICES</span></div><h2 className="mt-4 text-3xl font-extrabold text-blue-900">Microsoft SQL</h2><p className="mt-6 text-gray-600">Discover the potential of data utilization with MS SQL. Optimize operations, acquire valuable insights, and catalyze business expansion with <span className="font-bold text-blue-900">DilipVerse</span>.</p></div>
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map(item => <FadeCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
};

const CallToAction = () => (
  <section className="bg-orange-50 py-20">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-blue-900">Ready to Leverage Microsoft Technologies?</h2>
      <p className="mt-4 text-lg text-gray-700">Contact <span className="font-bold text-orange-600">DilipVerse</span> expert consultants today to discuss your project and get a customized solution.</p>
      <Link to="/contact" className="mt-8 inline-flex items-center bg-orange-600 text-white font-semibold px-8 py-3 rounded-md text-lg shadow-lg hover:bg-orange-700 transition-colors duration-300">
        Get a Free Consultation
        <ChevronRight className="h-5 w-5 ml-2" />
      </Link>
    </div>
  </section>
);

// --- Main Page Component ---
const MicrosoftConsultingPage = () => {
  return (
    <>
      <PageHeader />
      <ConsultingIntro />
      <ServiceOverview />
      <PowerAppsSection />
      <AzureSqlSection />
      <MsSqlSection />
      <CallToAction />
    </>
  );
};

export default MicrosoftConsultingPage;