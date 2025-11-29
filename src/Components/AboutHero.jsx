import React from 'react';

const AboutHero = () => {
  return (
    <section className="relative w-full bg-gradient-to-b from-blue-50 to-white py-24 md:py-32">
      {/* Background Decor (Optional - subtle glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-blue-100/30 blur-[100px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-900 mb-6 tracking-tight">
          About <span className="text-orange-500">DilipVerse</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-medium leading-relaxed">
          Empowering businesses with innovative and reliable IT solutions to navigate the digital future.
        </p>
      </div>
    </section>
  );
};

export default AboutHero;