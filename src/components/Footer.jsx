import React, { useEffect, useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

const Footer = ({ lang }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="bg-[#07294b] text-slate-200 mt-auto">
      <div className="tricolor-bar" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <h3 className="font-extrabold text-white text-base mb-2">{SCHOOL_INFO.nameEn}</h3>
          <p className="text-xs text-amber-300 font-semibold mb-2">{SCHOOL_INFO.nameHi}</p>
          <p className="text-xs text-slate-300 leading-relaxed">{SCHOOL_INFO.addressEn}</p>
          <p className="text-xs text-slate-400 mt-2">{SCHOOL_INFO.boardEn}</p>
        </div>

        <div>
          <h4 className="font-bold text-white mb-2">{lang === 'hi' ? 'त्वरित लिंक' : 'Quick Links'}</h4>
          <ul className="grid grid-cols-2 gap-1.5 text-xs">
            {[
              ['#home', 'Home'],
              ['#about', 'About Us'],
              ['#notices', 'Notice Board'],
              ['#academics', 'Academics'],
              ['#faculty', 'Faculty & Alumni'],
              ['#events', 'Events'],
              ['#admission', 'Admissions'],
              ['#contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="hover:text-amber-300 transition">› {label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-2">{lang === 'hi' ? 'समय एवं सूचना' : 'Live IST Clock'}</h4>
          <div className="text-xs bg-white/10 border border-white/15 rounded-md px-3 py-2 font-mono">
            {now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'medium' })} IST
          </div>
          <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
            Disclaimer: This portal is an informational website for P.I.C. Liyakhal (UBSE affiliated, Pauri Garhwal, Uttarakhand). Always verify official datesheets and results at <strong>ubse.uk.gov.in</strong>.
          </p>
        </div>
      </div>

      <div className="bg-[#051d36] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <span>© {new Date().getFullYear()} {SCHOOL_INFO.nameEn}. All rights reserved.</span>
          <span>
            Website developed by{' '}
            <a
              href="https://github.com/codetechie-abhay"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 font-semibold hover:underline"
            >
              Abhay Nautiyal (0xA13H4Y)
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
