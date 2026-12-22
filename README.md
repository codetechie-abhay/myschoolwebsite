# Public Inter College, Liyakhal — Official-Style School Portal

Modern, responsive, bilingual (**English / हिंदी**) website for **Public Inter College (P.I.C.), Liyakhal** (*पब्लिक इंटर कॉलेज, लियाखाल*), Block Pokhra, P.O. Seriyakhal, Pauri Garhwal, Uttarakhand – 246169, affiliated to the **Uttarakhand Board of School Education (UBSE), Ramnagar** (Classes 6th–12th).

Redesigned with a clean **Uttarakhand Government / UBSE educational portal** aesthetic — tricolor accent bar, accessibility controls (`A- / A / A+`, skip link), bilingual Hindi/English toggle, accessible notice ticker, filterable Notice Board with modal view, printable Admission Enquiry slip, and verified links to official Uttarakhand education portals.

![P.I.C. Liyakhal Website Preview](docs/preview.png)

## ✨ Features

- **Government / UBSE Portal Layout:** Tricolor top strip, deep navy utility bar & navigation, official Saraswati emblem & UBSE masthead, high-contrast typography (`Inter` + `Noto Sans Devanagari`).
- **Accessibility & Bilingual Support:** Live **हिंदी / English** toggle, font-size scaling (`A- / A / A+`), keyboard-friendly skip link, and `prefers-reduced-motion` support.
- **Live Notice Ticker & Official Notice Board:** Smooth CSS marquee with **Play/Pause** control (replacing deprecated `<marquee>`), category filters (`All`, `Admissions`, `Exams`, `Events`), and click-to-read detail modal.
- **Academics, Facilities & Events:** Junior Wing (6–8), High School (9–10), and Intermediate (11–12) overview, campus facilities, faculty/alumni voices, and local asset gallery.
- **Admission Enquiry Slip (Printable):** Client-side validated form that generates a reference ID (`PIC-YYYY-XXXX`), `mailto:` draft, and print-ready receipt via `window.print()`.
- **Important Govt. & UBSE Links:** Direct links to UBSE Ramnagar, Department of School Education Uttarakhand, National Scholarship Portal (NSP), DIKSHA, NCERT Textbooks, and Govt. of Uttarakhand.
- **Live IST Footer Clock & Disclaimer:** Displays live `Asia/Kolkata` time and reminds users to verify official datesheets/results on `ubse.uk.gov.in`.

## 🛠️ Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Google Fonts:** `Inter` & `Noto Sans Devanagari`
- **GitHub Pages** deployment via GitHub Actions (`.github/workflows/deploy.yml`)

## 🚀 Run Locally

```bash
git clone https://github.com/codetechie-abhay/myschoolwebsite.git
cd myschoolwebsite
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```text
src/
├── assets/               # Local images (logo.jpg, ubse.png, school-image.jpg, hill.jpg, event.jpg)
├── components/
│   ├── Header.jsx        # Utility bar, masthead, nav, mobile menu
│   ├── HeroSection.jsx   # Ticker bar, hero banner, key info strip
│   ├── AboutSection.jsx  # About school, Principal's desk, filterable Notice Board
│   ├── EventTestimonial.jsx
│   ├── AdmissionForm.jsx # Validated enquiry form + printable receipt
│   ├── ContactUs.jsx
│   ├── Footer.jsx        # Quick links, IST clock, UBSE disclaimer
│   └── HomePage.jsx
├── data/
│   └── schoolData.js     # Centralized bilingual EN/HI content & official links
├── App.jsx
└── index.css             # Fonts, tricolor bar, ticker animation, print CSS
```

## ⚠️ Disclaimer

This is an informational portal created for **Public Inter College, Liyakhal** (Pauri Garhwal, Uttarakhand). For official UBSE board datesheets, circulars, and results, always verify on **[ubse.uk.gov.in](https://ubse.uk.gov.in/)**.

---

Developed by **[Abhay Nautiyal (0xA13H4Y)](https://github.com/codetechie-abhay)**
