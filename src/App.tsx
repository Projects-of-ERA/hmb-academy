import { Routes, Route } from 'react-router-dom';

import { Header } from './components/Header/Header';
import { HomePage } from './pages/HomePage/HomePage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { WhatIsHMBPage } from './pages/WhatIsHMBPage/WhatIsHMBPage';
import { AcademiesCupPage } from './pages/AcademiesCupPage/AcademiesCupPage';
import { FAQPage } from './pages/FAQPage/FAQPage';
import { OpenAnAcademyPage } from './pages/OpenAnAcademyPage/OpenAnAcademyPage';

import './App.css';

function App() {
  return (
    <div className="site-wrapper">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/what-is-hmb" element={<WhatIsHMBPage />} />
        <Route path="/academies-cup" element={<AcademiesCupPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/open-an-academy" element={<OpenAnAcademyPage />} />
      </Routes>
    </div>
  );
}

export default App;
