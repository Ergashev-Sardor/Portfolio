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
      },
      {
        title: "React Todo App ⚙️",
        desc: "Простое и адаптивное приложение для задач, созданное на React и TypeScript. Пользователи могут добавлять, редактировать, удалять и отмечать задачи как выполненные.",
      },
      {
        title: "React Weather App ☁️",
        desc: "Простое и адаптивное погодное приложение на React и JavaScript. Пользователи могут проверять текущую погоду, прогноз и переключать Цельсий/Фаренгейт.",
      },
      {
        title: "Updated Game 🕹️",
        desc: "Updated Game — простая игра на HTML, CSS и JavaScript, где игрок собирает очки, преодолевает препятствия и соревнуется за лучший результат.",
      },
      {
        title: "Game Random Number 9",
        desc: "Game Random Number — простая игра на HTML, CSS и JavaScript, где игрок пытается угадать случайное число как можно быстрее.",
      },
      {
        title: "Vue App Game 🕹️",
        desc: "My Vue App Game — стратегическая мини-игра, вдохновленная StarCraft II, созданная на Vue.js. Игроки управляют юнитами и взаимодействуют с простыми RTS-механиками.",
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
      },
      {
        title: "React Todo App ⚙️",
        desc: "A simple and responsive Todo application built with React and TypeScript. Users can add, edit, delete, and mark tasks as completed.",
      },
      {
        title: "React Weather App ☁️",
        desc: "A simple and responsive weather application built with React and JavaScript. Users can check current weather, forecast, and switch between Celsius and Fahrenheit.",
      },
      {
        title: "Updated Game 🕹️",
        desc: "Updated Game — a simple HTML, CSS, and JavaScript game where the player collects points, overcomes obstacles, and competes for the best score.",
      },
      {
        title: "Game Random Number 9",
        desc: "Game Random Number — a simple HTML, CSS, and JavaScript game where the player tries to guess a random number as quickly as possible.",
      },
      {
        title: "Vue App Game 🕹️",
        desc: "My Vue App Game — a strategy mini-game inspired by StarCraft II, built with Vue.js. Players control units and interact with simple RTS-style mechanics.",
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
