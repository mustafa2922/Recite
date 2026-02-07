import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SurahList from "./components/Surah/SurahList";
import SurahDetail from "./components/Surah/SurahDetail";
import ThemeToggle from "./components/Layout/ThemeToggle";

function App() {
  return (
    <Router>
      <div className="App">
        <ThemeToggle />
        <Routes>
          <Route path="/" element={<SurahList />} />
          <Route path="/surah/:number" element={<SurahDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
