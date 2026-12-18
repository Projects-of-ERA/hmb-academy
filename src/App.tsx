import { Routes, Route } from 'react-router-dom';

import { Header } from './components/Header/Header';
import { HomePage } from './pages/HomePage/HomePage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { WhatIsHMBPage } from './pages/WhatIsHMBPage/WhatIsHMBPage';

import './App.css';

function App() {
  return (
    <div className="site-wrapper">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/what-is-hmb" element={<WhatIsHMBPage />} />
      </Routes>
    </div>
  );
}

export default App;
