import RevealOnScroll from "./RevealOnScroll";
import { useLanguage } from "./LanguageContext";

import "../styles/projeto2.css";

export default function Projetos2() {
  const { t } = useLanguage();

  return (
    <section id="projetos" className="section section--alt">
      <div className="container">
        <RevealOnScroll className="texto-projetos2">
          <RevealOnScroll className="section-heading align-left">
            <h2>{t.projects.title}</h2>
          </RevealOnScroll>

          <div className="projects-list">
            {t.projects.list.map((projeto) => (
              <div className="project-card" key={projeto.title}>
                <h3>{projeto.title}</h3>

                <p className="project-stack">{projeto.stack}</p>

                <p>{projeto.description}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
