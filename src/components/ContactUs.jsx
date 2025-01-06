import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Sending email using SMTP.js
    window.Email.send({
      Host: 'smtp.gmail.com',
      Username: 'sender@email_address.com', // Your email
      Password: 'your-email-password', // Your email password
      To: 'abhaynautiyal8791@gmail.com', // Recipient's email
      From: formData.email,
      Subject: `Message from ${formData.name}`,
      Body: `
        Name: ${formData.name}
        Email: ${formData.email}
        Message: ${formData.message}
      `,
    })
      .then((message) => {
        console.log(message);
        setSubmitted(true); // Set to true to show thank you message
      })
      .catch((error) => {
        console.error('Error sending email:', error);
      });
  };

  return (
    <div className="container mx-auto p-6">
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Contact Us</h2>
        {submitted ? (
          <div className="text-center">
            <h3 className="text-xl text-green-500">Thank you for reaching out! We'll get back to you soon.</h3>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="name">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Your Name"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Your Email"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Your Message"
                rows="5"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition duration-300"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactUs;
