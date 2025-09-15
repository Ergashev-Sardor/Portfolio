import React, { useState } from 'react';
import s from './footer.module.scss';
import { icons } from '../../assets/image';

const Footer = ({ theme }) => { // theme = 'light' или 'dark'
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div id='contacts' className={s.footer}>
      <h1 className={s.footer__title}>Contact me</h1>
      <div className={s.footer__container}>
        {/* Telegram */}
        <a href="https://t.me/sardorerg" target="_blank" rel="noopener noreferrer">
          <img
            src={theme === 'light' ? icons.telegram : icons.telegram_w}
            alt="Telegram"
            className={s.footer__container_telegram}
          />
        </a>

        {/* Instagram */}
        <a href="https://www.instagram.com/sardor.ergv" target="_blank" rel="noopener noreferrer">
          <img
            src={theme === 'light' ? icons.instagram : icons.instagram_w }
            alt="Instagram"
            className={s.footer__container_instagram}
          />
        </a>

        {/* Phone button */}
        <button className={s.footer__container_phone} onClick={() => setShowPopup(true)}>
          <img
            src={theme === 'light' ? icons.phone : icons.phone_w}
            alt="Phone"
          />
        </button>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className={s.popup}>
          <div className={s.popupContent}>
            <p className={s.footer__phone}>📞 +998 94 062 30 50</p>
            <button onClick={() => navigator.clipboard.writeText('+998940623050')}>Скопировать</button>
            <button onClick={() => setShowPopup(false)}>Закрыть</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Footer;
