// src/components/TechnologiesSection.jsx

import React from 'react';
import { Sparkle } from 'lucide-react';


import ig1  from "../assets/technologies/1.png";
import ig2  from "../assets/technologies/2.png";
import ig3  from "../assets/technologies/3.png";
import ig4  from "../assets/technologies/4.png";
import ig5  from "../assets/technologies/5.png";
import ig6  from "../assets/technologies/6.png";
import ig7  from "../assets/technologies/7.png";
import ig8  from "../assets/technologies/8.png";
import ig9  from "../assets/technologies/9.png";
import ig10  from "../assets/technologies/10.png";
import ig11  from "../assets/technologies/11.png";
import ig12  from "../assets/technologies/12.png";
import ig13  from "../assets/technologies/13.png";
import ig14  from "../assets/technologies/14.png";
import ig15  from "../assets/technologies/15.png";
import ig16  from "../assets/technologies/16.png";
import ig17  from "../assets/technologies/17.png";
import ig18  from "../assets/technologies/18.png";
import ig19  from "../assets/technologies/19.png";
import ig20  from "../assets/technologies/20.png";
import ig21  from "../assets/technologies/21.png";
import ig22  from "../assets/technologies/22.png";
import ig23  from "../assets/technologies/23.png";
import ig24  from "../assets/technologies/24.png";
import ig25  from "../assets/technologies/25.png";
import ig26  from "../assets/technologies/26.png";
import ig27  from "../assets/technologies/27.png";
import ig28  from "../assets/technologies/28.png";
import ig29  from "../assets/technologies/29.png";
import ig30  from "../assets/technologies/30.jpg";
import ig31  from "../assets/technologies/31.png";
import ig32  from "../assets/technologies/32.png";
import ig33  from "../assets/technologies/33.png";
import ig34  from "../assets/technologies/34.png";
import ig35  from "../assets/technologies/35.jpg";
import ig36  from "../assets/technologies/36.jpg";
import ig37  from "../assets/technologies/37.png";
import ig38  from "../assets/technologies/38.png";
import ig39  from "../assets/technologies/39.png";
import ig40  from "../assets/technologies/40.png";
import ig41  from "../assets/technologies/41.png";
import ig42  from "../assets/technologies/42.png";
import ig43  from "../assets/technologies/43.png";
import ig44  from "../assets/technologies/44.png";
import ig45  from "../assets/technologies/45.png";
import ig46  from "../assets/technologies/46.png";
import ig47  from "../assets/technologies/47.png";
import ig48  from "../assets/technologies/48.png";


// --- ZAROORI: LOGO DATA ---
//
// Yahaan par apne saare logos ka path set karo.
// 1. Apne saare logo images ko `public/logos/` folder mein daalo.
// 2. Niche diye gaye 'src' paths ko match karne ke liye file names rakho.
// 3. Agar koi logo nahi hai, toh use comment out kar do ya array se hata do.
//
const techGroups = [
  {
    title: "Web-Technologies",
    logos: [
      { src: ig1, alt: "php" },
      { src: ig2, alt: "Python" },
      { src: ig3, alt: ".NET" },
      { src: ig4, alt: "Node.js" },
      { src: ig5, alt: "JavaScript" },
      { src: ig6, alt: "HTML5" },
      { src: ig7, alt: "CSS3" },
      { src: ig8, alt: "Angular" },
    ]
  },
  {
    title: "Cross-Platform",
    logos: [
      { src: ig9, alt: "React Native" },
      { src: ig10, alt: "Flutter" },
      { src: ig11, alt: "Xamarin" },
    ]
  },
  {
    title: "Database",
    logos: [
      { src: ig12, alt: "MongoDB" },
      { src: ig13, alt: "MySQL" },
      { src: ig14, alt: "Firebase" },
      { src: ig15, alt: "SQL Server" },
      { src: ig16, alt: "Elasticsearch" },
      { src: ig17, alt: "PostgreSQL" },
    ]
  },
  {
    title: "Native-Android",
    logos: [
      { src: ig18, alt: "Android" },
      { src: ig19, alt: "Kotlin" },
      { src: ig20, alt: "Java" },
    ]
  },
  {
    title: "Native IOS",
    logos: [
      { src: ig21, alt: "Swift" },
      { src: ig22, alt: "Objective-C" }, // .png example
    ]
  },
  {
    title: "Cloud-based Enterprise Platform",
    logos: [
      { src: ig23, alt: "ServiceNow" },
    ]
  },
  {
    title: "Other Cloud Technologies",
    logos: [
      { src: ig24, alt: "AWS" },
      { src: ig25, alt: "Azure" },
      { src: ig26, alt: "Google Cloud" },
    //   { src: "/logos/cloud/firebase.svg", alt: "Firebase" },
    ]
  },
  {
    title: "Testing",
    logos: [
      { src: ig27, alt: "JMeter" },
      { src: ig28, alt: "Selenium" },
      { src: ig29, alt: "Appium" },
      // Add more testing tools here
    ]
  },
  {
    title: "Building Information Tool",
    logos: [
      { src: ig30, alt: "Revit" },
      { src: ig31, alt: "Architecture" },
      { src: ig32, alt: "Civil 3D" },
      
      // Add more BIM tools here
    ]
  },
  {
    title: "Microsoft Consulting Technologies",
    logos: [
      { src: ig33, alt: "Azure" },
      { src: ig34, alt: "Azure SQL" },
      { src: ig35, alt: "Azure Synapse" },
      { src: ig36, alt: "Dynamics 365" },
      { src: ig37, alt: "Power Platform" },
      { src: ig38, alt: "Power BI" },
      { src: ig39, alt: "Power Automate" },
      // Add more MS tools here
    ]
  },
  {
    title: "Other Technologies",
    logos: [
      { src: ig44, alt: "Photoshop" },
      { src: ig45, alt: "SAP" },
      { src: ig46, alt: "AI" },
      { src: ig47, alt: "Mainframe" },
    ]
  },
];

const TechnologiesSection = () => {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center space-x-2">
            <Sparkle className="h-6 w-6 text-orange-600" />
            <span className="text-sm font-semibold text-orange-600 tracking-wider">
              OUR TECH STACK
            </span>
          </div>
          
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-blue-900">
            Our Technologies
          </h2>
          
          <p className="mt-6 text-md md:text-lg text-gray-600">
            At Donvik Tech, we leverage the full potential of leading-edge technologies 
            to deliver exceptional results for our clients. From AI and machine learning 
            to IoT, we stay at the forefront of emerging tech to help businesses stay 
            competitive.
          </p>
        </div>

        {/* Technology Groups Grid */}
        <div className="mt-24 space-y-20">
          {techGroups.map((group) => (
            <div key={group.title}>
              
              {/* Group Title */}
              <h3 className="text-2xl font-bold text-blue-900 text-center">
                {group.title}
              </h3>

              {/* Logo Grid */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                {group.logos.map((logo) => (
                  <div 
                    key={logo.alt} 
                    className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex items-center justify-center h-28"
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TechnologiesSection;