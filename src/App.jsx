import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';

function App() {
  const [lang, setLang] = useState('en');
  const [fontScale, setFontScale] = useState(100);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6fa]">
      <Header
        lang={lang}
        setLang={setLang}
        fontScale={fontScale}
        setFontScale={setFontScale}
      />
      <main id="main-content" className="flex-1">
        <HomePage lang={lang} />
      </main>
    </div>
  );
}

export default App;
