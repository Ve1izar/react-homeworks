import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CityInfo from "./pages/CityInfo";
import MainAttraction from "./pages/MainAttraction";
import OtherAttractions from "./pages/OtherAttractions";
import Photos from "./pages/Photos";
import RegisterForm from "./pages/RegisterForm";
import "./App.css";



export default function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h2 className="logo">Моє місто</h2>
          <ul>
            <li><Link to="/">Про місто</Link></li>
            <li><Link to="/main">Найвідоміша пам'ятка</Link></li>
            <li><Link to="/others">Інші пам'ятки</Link></li>
            <li><Link to="/photos">Фотографії</Link></li>
            <li><Link to="/register">Реєстрація</Link></li>
          </ul>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<CityInfo />} />
            <Route path="/main" element={<MainAttraction />} />
            <Route path="/others" element={<OtherAttractions />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/register" element={<RegisterForm />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
