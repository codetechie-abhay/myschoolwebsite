import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

const INITIAL = {
  fullName: '',
  parentName: '',
  dob: '',
  gender: '',
  applyingClass: '',
  phoneNumber: '',
  email: '',
  previousSchool: '',
  address: '',
};

const AdmissionForm = ({ lang }) => {
  const [formData, setFormData] = useState(INITIAL);
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const refId = `PIC-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmitted({ ...formData, refId, date: new Date().toLocaleDateString('en-IN') });
  };

  const mailtoHref = submitted
    ? `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
        `Admission Enquiry [${submitted.refId}] - ${submitted.fullName}`
      )}&body=${encodeURIComponent(
        `Reference ID: ${submitted.refId}\nStudent Name: ${submitted.fullName}\nFather/Mother Name: ${submitted.parentName}\nDOB: ${submitted.dob}\nGender: ${submitted.gender}\nApplying For: ${submitted.applyingClass}\nPhone: ${submitted.phoneNumber}\nEmail: ${submitted.email}\nPrevious School: ${submitted.previousSchool}\nAddress: ${submitted.address}`
      )}`
    : '#';

  const inputCls =
    'w-full px-3 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0b3d6d]/30 focus:border-[#0b3d6d]';

  return (
    <section id="admission" className="max-w-7xl mx-auto px-4 py-12 scroll-mt-24">
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-[#0b3d6d] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold">
              {lang === 'hi' ? 'ऑनलाइन प्रवेश पूछताछ फॉर्म (Admission Enquiry)' : 'Admission Enquiry Form (Classes 6th – 12th)'}
            </h2>
            <p className="text-xs text-slate-200">
              {lang === 'hi'
                ? 'फॉर्म भरकर रसीद प्रिंट करें या विद्यालय कार्यालय को ईमेल भेजें।'
                : 'Fill the enquiry form to generate a printable slip or send via email to the school office.'}
            </p>
          </div>
          <span className="px-3 py-1 rounded bg-amber-500 text-slate-950 text-xs font-bold">Session 2026–27</span>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="max-w-2xl mx-auto border-2 border-emerald-600/30 bg-emerald-50/70 rounded-lg p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-200 pb-3">
                <div>
                  <h3 className="text-lg font-extrabold text-emerald-900">Enquiry Slip Generated</h3>
                  <p className="text-xs text-emerald-800">Reference No: <strong>{submitted.refId}</strong> · Date: {submitted.date}</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-700 text-white text-xs font-bold">READY</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2 text-sm text-slate-800">
                <div><strong>Student:</strong> {submitted.fullName}</div>
                <div><strong>Parent:</strong> {submitted.parentName}</div>
                <div><strong>Class:</strong> {submitted.applyingClass}</div>
                <div><strong>DOB:</strong> {submitted.dob}</div>
                <div><strong>Phone:</strong> {submitted.phoneNumber}</div>
                <div><strong>Previous School:</strong> {submitted.previousSchool}</div>
                <div className="sm:col-span-2"><strong>Address:</strong> {submitted.address}</div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2 no-print">
                <a
                  href={mailtoHref}
                  className="px-4 py-2 rounded-md bg-[#0b3d6d] text-white text-sm font-semibold hover:bg-[#07294b]"
                >
                  Send via Email App
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-md bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
                >
                  Print Slip
                </button>
                <button
                  type="button"
                  onClick={() => { setSubmitted(null); setFormData(INITIAL); }}
                  className="px-4 py-2 rounded-md border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100"
                >
                  New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name *</label>
                <input name="fullName" value={formData.fullName} onChange={handleChange} required className={inputCls} placeholder="Enter full name" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Father's / Mother's Name *</label>
                <input name="parentName" value={formData.parentName} onChange={handleChange} required className={inputCls} placeholder="Parent/Guardian name" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth *</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange} required className={inputCls}>
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Applying for Class *</label>
                <select name="applyingClass" value={formData.applyingClass} onChange={handleChange} required className={inputCls}>
                  <option value="">Select class</option>
                  {['Class 6th', 'Class 7th', 'Class 8th', 'Class 9th', 'Class 10th', 'Class 11th', 'Class 12th'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                <input type="tel" pattern="[0-9]{10}" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required className={inputCls} placeholder="10-digit mobile number" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputCls} placeholder="Optional email" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Previous School Name *</label>
                <input name="previousSchool" value={formData.previousSchool} onChange={handleChange} required className={inputCls} placeholder="Enter previous school" />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Complete Address *</label>
                <textarea rows="2" name="address" value={formData.address} onChange={handleChange} required className={inputCls} placeholder="Village/Ward, Block, Post Office, District, PIN" />
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-xs text-slate-500">
                  Required documents at office: Previous Marksheet, Transfer Certificate (TC), Birth/Aadhaar copy, Passport photos.
                </span>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-md bg-[#0b3d6d] hover:bg-[#07294b] text-white font-bold text-sm shadow transition"
                >
                  Generate Enquiry Slip
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdmissionForm;
