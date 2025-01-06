import React from 'react';
import logo from "../assets/ubse.png"; // Replace with actual path to your logo
import hillImage from "../assets/hill.jpg"; // Replace with actual path to your hill image
import sarswati from "../assets/logo.jpg"
const HeroSection = () => {
  return (
    <section
      className="relative bg-cover bg-center text-white py-20"
      style={{
        backgroundImage: `url(${hillImage})`,
        backgroundOpacity: 0.5,
      }}
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Marquee for scrolling message */}
        <marquee behavior="scroll" direction="left" className="text-xl font-semibold text-teal-400 mb-4">
          Welcome to PIC Liyakhal! Empowering the future with excellence in education.
        </marquee>

        <img
  src={sarswati}
  alt="School Logo"
  className="w-20 h-20 mx-auto mb-4 rounded-full"
/>

        
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Welcome to PIC Liyakhal
        </h1>
        
        <p className="text-lg md:text-xl mb-8">
  "गुणवत्ता शिक्षा का प्रतीक, जो प्रतिभा को निखारता है और समग्र विकास को बढ़ावा देता है।"
</p>

        
        <a
          href="#about"
          className="bg-white text-blue-500 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300"
        >
          Learn More
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
