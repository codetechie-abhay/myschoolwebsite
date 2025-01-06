import React from 'react';
import { motion } from 'framer-motion';
import event1 from "../assets/event.jpg"; // Event 1 Image
import event2 from "../assets/event.jpg"; // Event 2 Image
import event3 from "../assets/event.jpg"; // Event 3 Image

const EventTestimonials = () => {
  return (
    <section className="py-8 bg-gray-100">
      <div className="container mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <motion.div
          className="bg-white shadow-lg rounded-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Event Image */}
          <img
            src="https://scontent.fbek1-3.fna.fbcdn.net/v/t1.6435-9/92072789_316544239321963_3679968729862504448_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=gE1JZR37tlEQ7kNvgGgJjs5&_nc_zt=23&_nc_ht=scontent.fbek1-3.fna&_nc_gid=AwuD3HyHKNEXN7qKFPHnEIW&oh=00_AYADp9D_h_ExWSEJHXaY3CXix7rXG-AsLxjMnhMBqxY3Fw&oe=67A2C520"
            alt="Farewell 2020"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />

          {/* Event Details */}
          <h3 className="text-xl font-semibold mb-2">Farewell 2020</h3>
          <p className="text-teal-500 mb-4">PIC Liyakhal</p>
          <p className="text-gray-600">"Farewell 2020" was a heartwarming celebration held at PIC Liyakhal to bid a fond adieu to the talented Class 12th students. The event was filled with memorable moments, laughter, and reflections on the unforgettable journey of school life. As we wrapped up an era of friendships, achievements, and shared experiences, this farewell was a tribute to the resilience and hard work of the graduating class.</p>
        </motion.div>
        {/* Event 2: International Women's Day */}
        <motion.div
          className="bg-white shadow-lg rounded-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <img
            src="https://scontent.fbek1-4.fna.fbcdn.net/v/t39.30808-6/467015209_8672944532800774_4509052438852593287_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=c8mz--gdWXMQ7kNvgEf4IgE&_nc_zt=23&_nc_ht=scontent.fbek1-4.fna&_nc_gid=A0XhJ4Sqi_4bHHa0NjXEgx1&oh=00_AYA_faAnjdbLDRpeDfd7wMgaY8L9vnMzdhc4ccibdXTqRg&oe=6781103B"
            alt="International Women's Day"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">International Women's Day (8th March)</h3>
          <p className="text-teal-500 mb-4">PIC Liyakhal</p>
          <p className="text-gray-600">
            "A grand celebration of women’s contributions to society, featuring cultural performances, inspiring speeches, and fostering an empowering atmosphere for all."
          </p>
        </motion.div>

        {/* Event 3: Annual Sports Day */}
        <motion.div
          className="bg-white shadow-lg rounded-lg p-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <img
            src={event3}
            alt="Annual Sports Day"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Annual Sports Day</h3>
          <p className="text-teal-500 mb-4">PIC Liyakhal</p>
          <p className="text-gray-600">
            "Our Annual Sports Day brought together the students in a competitive spirit with a variety of sports and games to enjoy."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default EventTestimonials;
