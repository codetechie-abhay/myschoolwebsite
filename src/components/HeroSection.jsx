import React, { useState } from 'react';
import hillImage from '../assets/hill.jpg';
import { NOTICES, SCHOOL_INFO } from '../data/schoolData';

const HeroSection = ({ lang }) => {
  const [paused, setPaused] = useState(false);

  return (
    <section id="home">
      {/* Official Notice Ticker Bar */}
      <div className="bg-amber-50 border-b border-amber-200 text-slate-800 text-sm">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center gap-3">
          <span className="shrink-0 px-2.5 py-0.5 rounded bg-red-700 text-white text-xs font-bold uppercase tracking-wide">
            {lang === 'hi' ? 'नवीनतम' : 'Latest'}
          </span>
          <div className={`overflow-hidden flex-1 pl-2 ${paused ? 'ticker-paused' : ''}`}>
            <div className="ticker-track">
              {[...NOTICES, ...NOTICES].map((n, idx) => (
                <a key={idx} href="#notices" className="hover:text-[#0b3d6d] font-medium hover:underline">
                  • {lang === 'hi' ? n.titleHi : n.titleEn}
                </a>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="shrink-0 px-2 py-0.5 text-xs border border-amber-400 rounded bg-white hover:bg-amber-100 text-slate-700 font-semibold no-print"
          >
            {paused ? (lang === 'hi' ? 'चलाएं' : 'Play') : (lang === 'hi' ? 'रोकें' : 'Pause')}
          </button>
        </div>
      </div>

      {/* Hero Banner */}
      <div
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${hillImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#07294b]/90 via-[#0b3d6d]/78 to-[#07294b]/65" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-amber-200 text-xs font-semibold mb-4">
              🏔️ {lang === 'hi' ? 'पौड़ी गढ़वाल, उत्तराखंड · UBSE से संबद्ध' : 'Pauri Garhwal, Uttarakhand · UBSE Affiliated'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-3">
              {lang === 'hi' ? SCHOOL_INFO.nameHi : SCHOOL_INFO.nameEn}
            </h1>
            <p className="text-base sm:text-lg text-slate-100 font-medium mb-2">
              “{SCHOOL_INFO.mottoHi}”
            </p>
            <p className="text-sm sm:text-base text-slate-200/90 mb-7">
              {SCHOOL_INFO.mottoEn}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#admission"
                className="px-5 py-2.5 rounded-md bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow transition"
              >
                {lang === 'hi' ? 'प्रवेश पूछताछ फॉर्म' : 'Admission Enquiry'}
              </a>
              <a
                href="#notices"
                className="px-5 py-2.5 rounded-md bg-white/15 hover:bg-white/25 border border-white/40 text-white font-semibold text-sm transition"
              >
                {lang === 'hi' ? 'सूचना पट्ट देखें' : 'View Notice Board'}
              </a>
              <a
                href="https://ubse.uk.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-md bg-[#15803d] hover:bg-[#166534] text-white font-semibold text-sm transition"
              >
                {lang === 'hi' ? 'UBSE पोर्टल ↗' : 'UBSE Portal ↗'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Key Info Strip */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: '6th – 12th', labelEn: 'Classes Offered', labelHi: 'कक्षाएं' },
            { value: 'UBSE', labelEn: 'Uttarakhand Board', labelHi: 'उत्तराखंड बोर्ड' },
            { value: '246169', labelEn: 'Pauri Garhwal, UK', labelHi: 'पौड़ी गढ़वाल, UK' },
            { value: 'Hindi & Eng', labelEn: 'Medium Support', labelHi: 'माध्यम' },
          ].map((s, idx) => (
            <div key={s.value} className={`${idx < 3 ? 'md:border-r md:border-slate-200' : ''} ${idx % 2 === 0 ? 'border-r border-slate-200' : ''} px-2`}>
              <div className="text-lg sm:text-xl font-extrabold text-[#0b3d6d]">{s.value}</div>
              <div className="text-xs text-slate-600 font-medium">{lang === 'hi' ? s.labelHi : s.labelEn}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
