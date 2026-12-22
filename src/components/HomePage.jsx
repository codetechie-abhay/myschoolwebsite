import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import EventTestimonials from './EventTestimonial';
import AdmissionForm from './AdmissionForm';
import ContactUs from './ContactUs';
import Footer from './Footer';
import { ACADEMICS, FACILITIES, GOV_LINKS, PEOPLE } from '../data/schoolData';

const HomePage = ({ lang }) => {
  return (
    <div>
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />

      {/* Academics & Streams */}
      <section id="academics" className="bg-white border-y border-slate-200 py-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              {lang === 'hi' ? 'UBSE पाठ्यक्रम' : 'UBSE Curriculum'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b3d6d] mt-1">
              {lang === 'hi' ? 'शैक्षणिक वर्ग एवं सुविधाएं' : 'Academics & Campus Facilities'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {ACADEMICS.map((a) => (
              <div key={a.level} className="rounded-lg border border-slate-200 bg-slate-50 p-6 border-t-4 border-t-[#0b3d6d] hover:shadow-md transition">
                <div className="text-3xl mb-2">{a.icon}</div>
                <div className="text-xs font-bold uppercase tracking-wide text-amber-700">{a.level}</div>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5 mb-2">
                  {lang === 'hi' ? a.titleHi : a.titleEn}
                </h3>
                <p className="text-sm text-slate-600">{a.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FACILITIES.map((f) => (
              <div key={f.title} className="flex gap-3 p-4 rounded-md border border-slate-200 bg-white hover:border-[#0b3d6d]/40 transition">
                <span className="text-2xl shrink-0">{f.icon}</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{f.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty & Alumni Voices */}
      <section id="faculty" className="max-w-7xl mx-auto px-4 py-12 scroll-mt-24">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            {lang === 'hi' ? 'हमारे मार्गदर्शक एवं पूर्व छात्र' : 'Faculty & Alumni'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b3d6d] mt-1">
            {lang === 'hi' ? 'शिक्षकों एवं छात्रों के विचार' : 'Voices of P.I.C. Liyakhal'}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PEOPLE.map((p) => (
            <div key={p.name} className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${p.accent} text-white font-extrabold text-sm flex items-center justify-center shrink-0`}>
                  {p.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 text-sm truncate">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#0b3d6d] hover:underline">
                        {p.name}
                      </a>
                    ) : (
                      p.name
                    )}
                  </div>
                  <div className="text-xs text-amber-700 font-medium leading-snug">{p.role}</div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1">“{p.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      <EventTestimonials lang={lang} />
      <AdmissionForm lang={lang} />

      {/* Important Uttarakhand Government & Education Links */}
      <section id="links" className="bg-[#0b3d6d] text-white py-10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === 'hi' ? 'महत्वपूर्ण सरकारी एवं शिक्षा लिंक' : 'Important Government & UBSE Links'}
            </h2>
            <span className="text-xs text-amber-300 font-medium">Official Portals (Open in New Tab)</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {GOV_LINKS.map((g) => (
              <a
                key={g.url}
                href={g.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 transition"
              >
                <div>
                  <div className="font-semibold text-sm text-white">{g.name}</div>
                  <div className="text-xs text-amber-200">{g.tag}</div>
                </div>
                <span className="text-lg shrink-0">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ContactUs lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default HomePage;
