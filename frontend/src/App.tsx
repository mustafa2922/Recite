import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SurahList from "./components/Surah/SurahList";
import SurahDetail from "./components/Surah/SurahDetail";
import ThemeToggle from "./components/Layout/ThemeToggle";
import JuzList from './components/Juz/JuzList';
import JuzDetail from './components/Juz/JuzDetail';
import HomePage from './components/HomePage';

function App() {
  return (
    <Router>
      <div className="App">
        <ThemeToggle />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/surahs" element={<SurahList />} />
          <Route path="/surah/:number" element={<SurahDetail />} />
          <Route path="/juz" element={<JuzList />} />
          <Route path="/juz/:number" element={<JuzDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
