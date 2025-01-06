import React, { useState, useEffect } from 'react';

const Footer = () => {
  // State to hold the current time and date
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

  useEffect(() => {
    // Function to update the time every second
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleString());
    }, 1000);

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-6 text-center">
        {/* Marquee for scrolling text */}
        <marquee behavior="scroll" direction="left" className="text-xl font-semibold text-teal-400 mb-6">
          Welcome to PIC Liyakhal! Stay updated with our latest events and news.
        </marquee>

        {/* Footer content */}
        <p className="text-sm">
          &copy; {new Date().getFullYear()} PIC Liyakhal. All rights reserved.
        </p>
        
        {/* Clock showing the current date and time */}
        <p className="mt-2 text-lg">
          Current Time: {currentTime}
        </p>

        <p className="mt-2">
          Website by <a href="https://abhaynautiyalldev.netlify.app" className="text-teal-400">Abhay Nautiyal</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
