import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

const ContactUs = ({ lang }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const mailtoHref = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    `Website Enquiry from ${formData.name}`
  )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 py-12 scroll-mt-24">
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 shadow-sm p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#0b3d6d]">
            {lang === 'hi' ? 'संपर्क सूत्र (Contact Office)' : 'Contact School Office'}
          </h2>
          <div className="text-sm text-slate-700 space-y-3">
            <p>
              <strong>📍 Address:</strong><br />
              {SCHOOL_INFO.addressEn}
            </p>
            <p>
              <strong>🕘 Office Hours:</strong><br />
              Monday – Saturday: 9:00 AM – 2:30 PM (Closed on Govt. Holidays)
            </p>
            <p>
              <strong>✉️ Email:</strong><br />
              <a href={`mailto:${SCHOOL_INFO.email}`} className="text-[#0b3d6d] font-semibold hover:underline">
                {SCHOOL_INFO.email}
              </a>
            </p>
            <p>
              <strong>🏫 Board Affiliation:</strong><br />
              Uttarakhand Board of School Education (UBSE), Ramnagar
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 shadow-sm p-6">
          <h2 className="text-xl font-extrabold text-[#0b3d6d] mb-4">
            {lang === 'hi' ? 'संदेश भेजें' : 'Send a Message'}
          </h2>
          {sent ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-md p-5 space-y-3">
              <p className="text-sm font-semibold text-emerald-900">
                Thank you, {formData.name}! Your message is ready to send via your email app.
              </p>
              <div className="flex flex-wrap gap-2">
                <a href={mailtoHref} className="px-4 py-2 rounded bg-[#0b3d6d] text-white text-sm font-semibold hover:bg-[#07294b]">
                  Open in Email App
                </a>
                <button
                  type="button"
                  onClick={() => { setSent(false); setFormData({ name: '', email: '', message: '' }); }}
                  className="px-4 py-2 rounded border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name *</label>
                  <input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0b3d6d]/30 focus:border-[#0b3d6d]"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0b3d6d]/30 focus:border-[#0b3d6d]"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0b3d6d]/30 focus:border-[#0b3d6d]"
                  placeholder="Write your question regarding admissions, results, or documents..."
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-md bg-[#0b3d6d] hover:bg-[#07294b] text-white font-bold text-sm shadow transition"
              >
                {lang === 'hi' ? 'संदेश तैयार करें' : 'Prepare Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
