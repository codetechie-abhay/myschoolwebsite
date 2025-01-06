import React from 'react';
import schoolImage from "../assets/hill.jpg"; // Replace with the actual path to your school image

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">About PIC Liyakhal</h2>
        
        <div className="md:flex items-center justify-center space-x-10">
          <img
            src={schoolImage}
            alt="School Building"
            className="w-full md:w-1/2 rounded-lg shadow-lg mb-6 md:mb-0"
          />
          <div className="text-gray-700 text-lg md:text-left">
            <p className="mb-4">
              At <strong>PIC Liyakhal</strong>, we are proud to provide high-quality education from grades 6th to 12th. Located in the serene surroundings of Liyakhal Block, Pokhra, P.O. Seriyakhal, 246169, Pauri Garhwal, Uttarakhand, our school is committed to shaping the future of young minds.
            </p>
            <p className="mb-4">
              Our team of highly qualified and experienced teachers ensures that every student receives personalized attention and a strong foundation in all subjects. We focus on holistic development by encouraging academic excellence, creativity, and physical fitness.
            </p>
            <p className="mb-4">
              With modern facilities and a student-centered approach, we prepare our students to excel in their academic and personal lives, empowering them to achieve their goals and contribute positively to society.
            </p>
            <p className="mb-4">
              <strong>Address:</strong> Liyakhal Block, Pokhra, P.O. Seriyakhal, 246169, Pauri Garhwal, Uttarakhand
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
