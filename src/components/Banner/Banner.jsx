// src/components/Banner/Banner.jsx
import React from "react";
import s from "./banner.module.scss";
import translations from "../../translations";

const Banner = ({ currentLang = "ru" }) => {
  const t = translations[currentLang] || translations.ru;

  return (
    <div className={s.banner}>
      <div className={s.banner__container}>
        <h1 className={s.banner__title}>{t.banner.title}</h1>
        <a className={s.banner__button} href="#contacts">
          {t.banner.button}
        </a>
      </div>
    </div>
  );
};

export default Banner;
