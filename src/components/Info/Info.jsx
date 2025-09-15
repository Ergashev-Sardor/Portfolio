// src/components/Info/Info.jsx
import React from "react";
import s from "./info.module.scss";
import { images } from "../../assets/image.js";
import translations from "../../translations";

const Info = ({ currentLang = "ru" }) => {
  const t = translations[currentLang] || translations.ru;

  return (
    <section id="info" className={s.info}>
      <h1 className={s.info__title}>{t.info.title}</h1>
      <img src={images.my_portrait} alt="portrait" className={s.info__img} />
      <div className={s.info__box}>
        <h2 className={s.info__box_titile}>{t.info.name}</h2>
        {t.info.desc.map((p, i) => (
          <p key={i} className={s.info__box_text}>
            {p}
          </p>
        ))}
      </div>
    </section>
  );
};

export default Info;
