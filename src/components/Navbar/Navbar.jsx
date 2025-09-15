// src/components/Navbar/Navbar.jsx
import React, { useState } from "react";
import s from "./navbar.module.scss";
import translations from "../../translations"; // путь к src/translations.js

const Navbar = ({ onToggleTheme, currentLang = "ru", onChangeLang = () => {} }) => {
  const [animating, setAnimating] = useState(false);
  const t = translations[currentLang] || translations.ru; // защита

  const handleToggle = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      onToggleTheme && onToggleTheme();
      setAnimating(false);
    }, 300);
  };

  return (
    <div className={s.navbar}>
      <h1 className={s.navbar__title}>ESITC</h1>

      <div className={s.navbar__container}>
        <a href="#info">{t.navbar.about}</a>
        <a href="#projects">{t.navbar.projects}</a>
        <a href="#contacts">{t.navbar.contacts}</a>
      </div>

      <div className={s.navbar__buttons}>
        <button
          className={`${s.navbar__theme} ${animating ? s.animating : ""}`}
          onClick={handleToggle}
        >
          <span className={s.sun}>☀️</span>
          <span className={s.moon}>🌙</span>
        </button>

        <button className={s.controls__lang} onClick={onChangeLang}>
          {currentLang === "ru" ? "EN" : "RU"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
