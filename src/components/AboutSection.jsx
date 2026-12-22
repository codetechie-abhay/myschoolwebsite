import React, { useState } from 'react';
import schoolImage from '../assets/school-image.jpg';
import { NOTICES, SCHOOL_INFO } from '../data/schoolData';

const CATEGORIES = ['All', 'Admissions', 'Exams', 'Events'];

const AboutSection = ({ lang }) => {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = cat === 'All' ? NOTICES : NOTICES.filter((n) => n.category === cat);

  return (
    <section id="about" className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: About & Principal's Desk */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="bg-[#0b3d6d] text-white px-5 py-3 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold">
              {lang === 'hi' ? 'विद्यालय का परिचय (About P.I.C. Liyakhal)' : 'About P.I.C. Liyakhal'}
            </h2>
            <span className="text-xs text-amber-300 font-semibold">Est. Community School</span>
          </div>
          <div className="p-5 sm:p-6 space-y-5">
            <div className="grid sm:grid-cols-5 gap-5 items-center">
              <img
                src={schoolImage}
                alt="P.I.C. Liyakhal Campus"
                className="sm:col-span-2 w-full h-44 object-cover rounded-md border border-slate-200"
              />
              <div className="sm:col-span-3 text-sm text-slate-700 space-y-2.5">
                <p>
                  <strong>{SCHOOL_INFO.nameEn}</strong> ({SCHOOL_INFO.nameHi}) provides quality education from
                  <strong> Classes 6th to 12th</strong> in the peaceful hillside region of <strong>Block Pokhra,
                  Pauri Garhwal, Uttarakhand</strong>.
                </p>
                <p>
                  Affiliated to the <strong>Uttarakhand Board of School Education (UBSE), Ramnagar</strong>, our
                  institution emphasizes strong academic foundations, discipline, cultural values, and holistic growth.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border-l-4 border-[#0b3d6d] rounded-r-md p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0b3d6d] to-[#1e5f9e] text-white font-bold text-sm flex items-center justify-center shrink-0">
                  DR
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Principal Deepak Rawat</div>
                  <div className="text-xs text-slate-600">{lang === 'hi' ? 'प्रधानाचार्य का संदेश' : "Principal's Message · P.I.C. Liyakhal"}</div>
                </div>
              </div>
              <p className="text-sm text-slate-700 italic">
                “At P.I.C. Liyakhal, academic excellence and personal character go hand in hand. We guide every student
                to become confident, responsible, and ready to contribute positively to society.”
              </p>
            </div>

            <div className="text-xs sm:text-sm bg-amber-50 border border-amber-200 rounded-md px-4 py-2.5 text-slate-700">
              <strong>{lang === 'hi' ? 'पता:' : 'Address:'}</strong>{' '}
              {lang === 'hi' ? SCHOOL_INFO.addressHi : SCHOOL_INFO.addressEn}
            </div>
          </div>
        </div>

        {/* Right: Official Notice Board */}
        <div id="notices" className="lg:col-span-5 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden scroll-mt-28">
          <div className="bg-[#0b3d6d] text-white px-5 py-3 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold">
              {lang === 'hi' ? 'सूचना पट्ट (Notice Board)' : 'Official Notice Board'}
            </h2>
            <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded font-semibold">
              {NOTICES.filter((n) => n.isNew).length} NEW
            </span>
          </div>

          <div className="px-4 pt-3 pb-2 border-b border-slate-200 flex flex-wrap gap-1.5 bg-slate-50">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                  cat === c
                    ? 'bg-[#0b3d6d] text-white'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className="divide-y divide-slate-200 max-h-[420px] overflow-y-auto">
            {filtered.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => setSelected(n)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50/70 transition flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                      {n.category}
                    </span>
                    <span className="text-slate-500">{n.date}</span>
                    {n.isNew && <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">NEW</span>}
                  </div>
                  <div className="text-sm font-semibold text-[#0b3d6d] leading-snug">
                    {lang === 'hi' ? n.titleHi : n.titleEn}
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Notice Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-lg max-w-lg w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0b3d6d] text-white px-5 py-3 flex items-center justify-between">
              <span className="text-sm font-bold">{selected.category} · {selected.date}</span>
              <button type="button" onClick={() => setSelected(null)} className="text-white/80 hover:text-white text-lg font-bold">×</button>
            </div>
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-bold text-slate-900">{lang === 'hi' ? selected.titleHi : selected.titleEn}</h3>
              <p className="text-sm text-slate-700">{selected.detail}</p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-1.5 rounded bg-[#0b3d6d] text-white text-sm font-semibold hover:bg-[#07294b]"
                >
                  {lang === 'hi' ? 'बंद करें' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AboutSection;
