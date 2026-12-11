import { HiArrowDown } from "react-icons/hi";

import RevealOnScroll from "./RevealOnScroll";
import { useLanguage } from "./LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <section id="home" className="section">
      <div className="container grid-home">
        <RevealOnScroll className="texto-home">
          <p className="home-greeting">
            <svg
              className="cursor-blink"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36Z" />
            </svg>
            {t.home.greeting}
          </p>

          <h1>{t.home.title}</h1>

          <p className="home-subtitle">{t.home.subtitle}</p>

          <p className="home-description">{t.home.description}</p>

          <div className="home-actions">
            <a href="#projetos" className="btn">
              {t.home.ctaProjects}
              <HiArrowDown aria-hidden="true" />
            </a>

            <a href="#contato" className="btn secondary">
              {t.home.ctaContact}
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="foto-perfil" delay={160}>
          <div className="foto-wrap">
            <img
              src="img/gopher.png"
              alt=""
              aria-hidden="true"
              className="badge-deco badge-gopher"
            />

            <div className="foto-ring">
              <img src="img/me.jpeg" alt={t.home.title} />
            </div>

            <img
              src="img/bash.svg"
              alt=""
              aria-hidden="true"
              title="Bash"
              className="badge-deco badge-bash"
            />

            <img
              src="img/docker.svg"
              alt=""
              aria-hidden="true"
              title="Docker"
              className="badge-deco badge-docker"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
