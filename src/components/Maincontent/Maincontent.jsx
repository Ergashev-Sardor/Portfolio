import React from "react";
import s from "./maincontent.module.scss";

const translations = {
  ru: {
    title: "Мои проекты",
    button: "Посмотреть",
    projects: [
      {
        title: "React App 🛍️",
        desc: "Минимальная настройка React с использованием Vite, поддержкой HMR и конфигурацией ESLint.",
        link: "https://github.com/Ergashev-Sardor/React__App.git", 
      },
      {
        title: "React Todo App ⚙️",
        desc: "Простое и адаптивное приложение для задач, созданное на React и TypeScript.",
        link: "https://github.com/Ergashev-Sardor/Todo.git", 
      },
      {
        title: "React Weather App ☁️",
        desc: "Простое и адаптивное погодное приложение на React и JavaScript.",
        link: "https://github.com/Ergashev-Sardor/Weather__App.git", 
      },
      {
        title: "Updated Game 🕹️",
        desc: "Updated Game — простая игра на HTML, CSS и JavaScript.",
        link: "https://github.com/Ergashev-Sardor/updated-game.git", 
      },
      {
        title: "Vue App Game 🕹️",
        desc: "My Vue App Game — стратегическая мини-игра, вдохновленная StarCraft II.",
        link: "https://github.com/Ergashev-Sardor/myVue-App_Game.git", 
      },
    ],
  },
  en: {
    title: "My projects",
    button: "View",
    projects: [
      {
        title: "React App 🛍️",
        desc: "A minimal React setup using Vite, featuring Hot Module Replacement (HMR) and ESLint configuration.",
        link: "https://github.com/Ergashev-Sardor/React__App.git",
      },
      {
        title: "React Todo App ⚙️",
        desc: "A simple and responsive Todo application built with React and TypeScript.",
        link: "https://github.com/Ergashev-Sardor/Todo.git",
      },
      {
        title: "React Weather App ☁️",
        desc: "A simple and responsive weather application built with React and JavaScript.",
        link: "https://github.com/Ergashev-Sardor/Weather__App.git",
      },
      {
        title: "Updated Game 🕹️",
        desc: "Updated Game — a simple HTML, CSS, and JavaScript game.",
        link: "https://github.com/Ergashev-Sardor/updated-game.git",
      },
      {
        title: "Vue App Game 🕹️",
        desc: "My Vue App Game — a strategy mini-game inspired by StarCraft II, built with Vue.js.",
        link: "https://github.com/Ergashev-Sardor/myVue-App_Game.git",
      },
    ],
  },
};

const Maincontent = ({ currentLang = "ru" }) => {
  const t = translations[currentLang] || translations.ru;

  return (
    <div id="projects" className={s.main}>
      <h1 className={s.main__title}>{t.title}</h1>
      {t.projects.map((p, index) => (
        <div key={index} className={s.main__card}>
          <h2 className={s.main__card_title}>{p.title}</h2>
          <p className={s.main__card_text}>{p.desc}</p>
          <a href={p.link} target="_blank" rel="noopener noreferrer">
            <button className={s.main__card_button}>{t.button}</button>
          </a>
        </div>
      ))}
    </div>
  );
};

export default Maincontent;
