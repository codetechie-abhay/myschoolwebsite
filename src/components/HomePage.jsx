import React from "react";
import { motion } from "framer-motion"; // Import motion
import schoolImage from "../assets/school-image.jpg";
import logo from "../assets/ubse.png"; 
import EventTestimonials from "./EventTestimonial";
import Footer from "./Footer";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ContactUs from "./ContactUs";
import AdmissionForm from "./AdmissionForm";


const HomePage = () => {
  return (
    <div>

      <HeroSection />
      <AboutSection />

      
      
      {/* Experience Section */}
      <section id="experiences" className="py-16 bg-gray-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            What Our Teachers and Students Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Principal Testimonial */}
<motion.div
  className="bg-white shadow-lg rounded-lg p-6"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.6 }}
>
  <img
    src="https://scontent.fbek1-3.fna.fbcdn.net/v/t39.30808-6/470686452_8868086259953266_2723640120674512366_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=dyevpWdFp9kQ7kNvgE8TNh0&_nc_zt=23&_nc_ht=scontent.fbek1-3.fna&_nc_gid=AAnLk2Ic3IpIVr9yMgpgUiO&oh=00_AYCmpZLiicI21VSMz1sb04OpjXwcIEjDCxmpD7q-ZG1fdA&oe=678109C4"
    alt="Principal Deepak Rawat"
    className="w-24 h-24 mx-auto rounded-full mb-4"
  />
  <h3 className="text-xl font-semibold mb-2">
    <a href="https://www.facebook.com/teac.deepakrawat" className="text-teal-500 hover:text-teal-400 transition duration-300">
      Principal Deepak Rawat
    </a>
  </h3>
  <p className="text-teal-500 mb-4">Principal, PIC Liyakhal</p>
  <p className="text-gray-600">
    "At PIC Liyakhal, we are committed to fostering a holistic environment where both academic and personal growth are equally prioritized.
    The support we provide to our students ensures they not only excel in their studies but also become responsible, well-rounded individuals ready
    to take on the world."
  </p>
</motion.div>
            {/* Teacher Testimonial */}
            <motion.div
              className="bg-white shadow-lg rounded-lg p-6"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://scontent.fbek1-5.fna.fbcdn.net/v/t1.6435-9/81320687_2324471507652799_8015109496386879488_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=833d8c&_nc_ohc=568VjU0F6nQQ7kNvgGwQZOr&_nc_zt=23&_nc_ht=scontent.fbek1-5.fna&_nc_gid=AJfQtJouGgVE9ZcKc1Ob-vt&oh=00_AYDP61UjedKwtQNQLcORtQsSQnkYn2lMD7Ux8Yhl0Rh1Hw&oe=67A2A976" 
                alt="Teacher"
                className="w-24 h-24 mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Dr. Shailendar</h3>
              <p className="text-teal-500 mb-4">Teacher, Mathematics</p>
              <p className="text-gray-600">
                "Teaching at PIC Liyakhal has been an incredibly rewarding
                experience. The students are highly motivated, and the faculty
                support system is amazing. It's an environment that encourages
                growth and learning for both students and teachers."
              </p>
            </motion.div>
            

            {/* Teacher Testimonial */}
            <motion.div
            className="bg-white shadow-lg rounded-lg p-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            >
            <img
                src="https://scontent.fbek1-4.fna.fbcdn.net/v/t39.30808-6/301840759_639823644228846_3540909817241218656_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=U5_IBB1KxG4Q7kNvgFIcdcj&_nc_zt=23&_nc_ht=scontent.fbek1-4.fna&_nc_gid=AqdfxmHhFf0gXjgI9F9fz_T&oh=00_AYAA7JUwx8Ya-hAm1U91ZjE7hWeHPFQehpCP3bfRZF-7RA&oe=67812C89"
                alt="Suman Dhoundiyal"
                className="w-24 h-24 mx-auto rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">
                <a href="https://www.facebook.com/sumandhoundiyal.suman" className="text-teal-500 hover:text-teal-400 transition duration-300">
                Suman Dhoundiyal
                </a>
            </h3>
            <p className="text-teal-500 mb-4">Teacher of Sanskrit</p>
            <p className="text-gray-600">
                PIC Liyakhal has been a place where I not only received exceptional education but also developed lifelong friendships. The
                faculty here truly cares about our personal and academic growth.
            </p>
            </motion.div>
{/* Student Testimonial */}
<motion.div
  className="bg-white shadow-lg rounded-lg p-6"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
>
  <img
    src="https://scontent.fbek1-2.fna.fbcdn.net/v/t39.30808-6/471324871_566243392866462_6552170908662357125_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=GMYh-fUrh3wQ7kNvgGukCz0&_nc_zt=23&_nc_ht=scontent.fbek1-2.fna&_nc_gid=A4O3EFO06aMk40QkavS0Ju6&oh=00_AYCMjSv2DddyUJGTDSCDPdVudgtdkPbFrCQ-qGGOShF3RQ&oe=67812F1A"
    alt="Abhay Nautiyal"
    className="w-24 h-24 mx-auto rounded-full mb-4"
  />
  <h3 className="text-xl font-semibold mb-2">
    <a href="https://www.facebook.com/profile.php?id=100084424183668" className="text-teal-500 hover:text-teal-400 transition duration-300">
      Abhay Nautiyal
    </a>
  </h3>
  <p className="text-teal-500 mb-4">Student, Passed 12th in 2020 with 80%</p>
  <p className="text-gray-600">
    "PIC Liyakhal was a transformative experience for me. The teachers not only provided excellent academic support but also guided me
    through personal growth. The school truly nurtures its students, preparing us for the challenges ahead."
  </p>
</motion.div>


            

          </div>
        </div>
      </section>
      <AdmissionForm/>
        <EventTestimonials />
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-teal-500 text-white w-16 h-16 flex items-center justify-center mx-auto rounded-full mb-4">
                🎓
              </div>
              <h3 className="text-xl font-bold mb-2">Academic Excellence</h3>
              <p className="text-gray-600">
                A robust curriculum and expert faculty to ensure student
                success.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-500 text-white w-16 h-16 flex items-center justify-center mx-auto rounded-full mb-4">
                🏫
              </div>
              <h3 className="text-xl font-bold mb-2">Modern Infrastructure</h3>
              <p className="text-gray-600">
                Fully-equipped labs, digital classrooms, and ample resources.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-teal-500 text-white w-16 h-16 flex items-center justify-center mx-auto rounded-full mb-4">
                🌱
              </div>
              <h3 className="text-xl font-bold mb-2">Holistic Growth</h3>
              <p className="text-gray-600">
                Emphasis on academics, extracurriculars, and life skills.
              </p>
            </div>
          </div>
        </div>
      </section>
      <ContactUs/>
      <Footer />
    </div>
  );
};

export default HomePage;
