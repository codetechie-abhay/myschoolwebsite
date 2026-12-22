import React, { useState } from 'react';
import ubseLogo from '../assets/ubse.png';
import schoolLogo from '../assets/logo.jpg';
import { SCHOOL_INFO } from '../data/schoolData';

const NAV_ITEMS = [
  { id: 'home', en: 'Home', hi: 'मुख्य पृष्ठ' },
  { id: 'about', en: 'About', hi: 'परिचय' },
  { id: 'notices', en: 'Notices', hi: 'सूचना पट्ट' },
  { id: 'academics', en: 'Academics', hi: 'शैक्षणिक' },
  { id: 'faculty', en: 'Faculty', hi: 'शिक्षक एवं छात्र' },
  { id: 'events', en: 'Events', hi: 'कार्यक्रम' },
  { id: 'admission', en: 'Admissions', hi: 'प्रवेश' },
  { id: 'links', en: 'Govt. Links', hi: 'महत्वपूर्ण लिंक' },
  { id: 'contact', en: 'Contact', hi: 'संपर्क' },
];

const Header = ({ lang, setLang, fontScale, setFontScale }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* National Tricolor Strip */}
      <div className="tricolor-bar" aria-hidden="true" />

      {/* Government Utility & Accessibility Bar */}
      <div className="bg-[#07294b] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-medium">
              {lang === 'hi' ? 'उत्तराखंड विद्यालयी शिक्षा परिषद (UBSE), रामनगर' : 'Uttarakhand Board of School Education (UBSE), Ramnagar'}
            </span>
            <span className="hidden sm:inline text-slate-400">|</span>
            <a href="#main-content" className="hidden sm:inline hover:text-amber-300 underline-offset-2 hover:underline">
              {lang === 'hi' ? 'मुख्य सामग्री पर जाएं' : 'Skip to main content'}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-slate-600 rounded overflow-hidden" aria-label="Text size controls">
              <button
                type="button"
                onClick={() => setFontScale(Math.max(90, fontScale - 8))}
                className="px-2 py-0.5 hover:bg-slate-700 transition"
                title="Decrease text size"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setFontScale(100)}
                className="px-2 py-0.5 border-x border-slate-600 hover:bg-slate-700 transition"
                title="Reset text size"
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setFontScale(Math.min(116, fontScale + 8))}
                className="px-2 py-0.5 hover:bg-slate-700 transition"
                title="Increase text size"
              >
                A+
              </button>
            </div>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
            >
              {lang === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>
        </div>
      </div>

      {/* Official Crest Masthead */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3 sm:gap-4 min-w-0">
            <img
              src={schoolLogo}
              alt="P.I.C. Liyakhal Emblem"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#0b3d6d]/20 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-base sm:text-2xl font-extrabold text-[#0b3d6d] leading-tight truncate">
                {lang === 'hi' ? SCHOOL_INFO.nameHi : SCHOOL_INFO.nameEn}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-amber-700 leading-snug truncate">
                {lang === 'hi' ? SCHOOL_INFO.nameEn : SCHOOL_INFO.nameHi}
              </div>
              <div className="hidden md:block text-xs text-slate-600 mt-0.5">
                {lang === 'hi' ? SCHOOL_INFO.addressHi : SCHOOL_INFO.addressEn}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex flex-col items-end text-right">
              <img src={ubseLogo} alt="UBSE Uttarakhand Board Logo" className="h-12 w-auto object-contain" />
              <span className="text-[11px] text-slate-500 font-medium">UBSE Affiliated · 6th–12th</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-md border border-slate-300 text-[#0b3d6d] hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Govt Navy Navigation Bar */}
      <nav className="bg-[#0b3d6d] text-white hidden lg:block" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-4 py-2.5 text-sm font-medium border-b-2 border-transparent hover:border-amber-400 hover:bg-[#0e4a84] transition"
              >
                {lang === 'hi' ? item.hi : item.en}
              </a>
            ))}
          </div>
          <a
            href="#admission"
            className="px-3.5 py-1.5 my-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wide transition"
          >
            {lang === 'hi' ? 'प्रवेश पूछताछ' : 'Admission Enquiry'}
          </a>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav className="lg:hidden bg-[#0b3d6d] text-white border-t border-blue-900" aria-label="Mobile navigation">
          <div className="px-4 py-2 grid grid-cols-2 gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm rounded hover:bg-[#0e4a84]"
              >
                {lang === 'hi' ? item.hi : item.en}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
