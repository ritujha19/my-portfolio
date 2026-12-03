import { useState, useEffect, useLayoutEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import { Route, Routes, useLocation } from "react-router-dom";
import About from "./customComponent/About";
import Contact from "./customComponent/Contact";
import Footor from "./customComponent/Footor";
import Header from "./customComponent/Header";
import Hero from "./customComponent/Hero";
import Projects from "./customComponent/Projects";
import Skills from "./customComponent/Skills";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
    document.documentElement.classList.add("dark");
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <>
      <div
        className={
          darkMode
            ? "bg-dark min-h-screen text-white"
            : "bg-white min-h-screen text-gray-900"
        }
      >
        <div className="relative z-20 w-full">
          <ScrollToTop />
          <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <main>
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/About" element={<About />} />
              <Route path="/Skills" element={<Skills />} />
              <Route path="/Projects" element={<Projects />} />
              <Route path="/Contact" element={<Contact />} />
            </Routes>
          </main>
          <Footor />
        </div>
      </div>
    </>
  );
}

export default App;
