import React from 'react';
import eventImg from '../assets/event.jpg';
import schoolImg from '../assets/school-image.jpg';
import hillImg from '../assets/hill.jpg';

const EVENTS = [
  {
    img: schoolImg,
    badge: 'Class 12th Farewell',
    titleEn: 'Farewell Celebration — Class 12th',
    titleHi: 'कक्षा 12वीं विदाई समारोह',
    desc: 'A heartwarming celebration bidding farewell to graduating Class 12th students, celebrating memories, friendships, and academic dedication.',
  },
  {
    img: hillImg,
    badge: '8 March',
    titleEn: "International Women's Day",
    titleHi: 'अंतर्राष्ट्रीय महिला दिवस',
    desc: 'Cultural performances, student speeches, and inspiring programs recognizing women’s contributions to education, family, and society.',
  },
  {
    img: eventImg,
    badge: 'Annual Event',
    titleEn: 'Annual Sports Day & Activities',
    titleHi: 'वार्षिक खेलकूद एवं सांस्कृतिक दिवस',
    desc: 'Track events, team games, and cultural activities fostering sportsmanship, fitness, confidence, and teamwork among students.',
  },
];

const EventTestimonials = ({ lang }) => {
  return (
    <section id="events" className="bg-white border-y border-slate-200 py-12 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            {lang === 'hi' ? 'विद्यालय गतिविधियां एवं गैलरी' : 'Campus Life & Gallery'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b3d6d] mt-1">
            {lang === 'hi' ? 'प्रमुख कार्यक्रम' : 'School Events & Celebrations'}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {EVENTS.map((ev) => (
            <article key={ev.titleEn} className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50 hover:shadow-md transition flex flex-col">
              <div className="relative h-52 overflow-hidden">
                <img src={ev.img} alt={ev.titleEn} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-[#0b3d6d] text-white text-xs font-semibold">
                  {ev.badge}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {lang === 'hi' ? ev.titleHi : ev.titleEn}
                </h3>
                <p className="text-xs text-amber-700 font-semibold mb-2">P.I.C. Liyakhal</p>
                <p className="text-sm text-slate-600 flex-1">{ev.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventTestimonials;
