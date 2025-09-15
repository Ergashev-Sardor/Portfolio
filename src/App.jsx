import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Banner from "./components/Banner/Banner";
import Info from "./components/Info/Info";
import Maincontent from "./components/Maincontent/Maincontent";
import Footer from "./components/Footer/Footer";

function App() {
  const [lang, setLang] = useState("ru");

  // при старте читаем тему из localStorage или ставим light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme); // сохраняем тему
  }, [theme]);

  const toggleLang = () => setLang(prev => (prev === "ru" ? "en" : "ru"));
  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

  return (
    <>
      <Navbar
        onToggleTheme={toggleTheme}
        currentLang={lang}
        onChangeLang={toggleLang}
      />
      <Banner currentLang={lang} />
      <Info currentLang={lang} />
      <Maincontent currentLang={lang} />
      <Footer />
    </>
  );
}

export default App;
