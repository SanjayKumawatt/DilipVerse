import React from 'react';
import { Sparkles } from 'lucide-react';
import logo from "../assets/logo.png";


const AboutSection = () => {
    return (
        <section className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Big Brand Visual */}
                    <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm relative">
                        {/* Background Glow Effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50 -z-10"></div>

                        {/* Large SVG Logo (High Tech Shield Concept) */}
                        <img src={logo} alt="" />
                        <p className="text-gray-500 font-medium tracking-wide uppercase text-sm md:text-base">
                            Continuous Commitment to Excellence
                        </p>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="space-y-6">
                        {/* Section Tag */}
                        <div className="flex items-center gap-2 text-orange-500 font-bold text-sm tracking-wider uppercase">
                            <Sparkles className="h-4 w-4" />
                            <span>About Us</span>
                        </div>

                        {/* Headline */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                            Driving Growth with Technology: We Empower Your Business with <span className="text-blue-700">Cutting-Edge IT Solutions</span>
                        </h2>

                        {/* Paragraphs (Updated with DilipVerse Name) */}
                        <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                            <p>
                                At <strong>DilipVerse</strong>, we're dedicated to helping businesses navigate the digital landscape. Our team's success in delivering complex projects marks a significant milestone in our ongoing commitment to excellence and quality.
                            </p>

                            <p>
                                As a premier IT services provider, DilipVerse specializes in helping businesses harness technology to reach their objectives. Our team of seasoned professionals is focused on innovation, allowing us to deliver customized solutions that meet the unique challenges and opportunities of each client.
                            </p>

                            <p>
                                Our mission is simple: empower organizations to flourish in a digital world by providing exceptional service, quality, and value. From custom software development to advanced cloud computing, our forward-thinking services ensure organizations stay ahead of the curve.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;