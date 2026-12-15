import RevealOnScroll from "./RevealOnScroll";
import ProjectCard from "./ProjectCard";
import SectionTitle from "./SectionTitle";
import { useLanguage } from "./LanguageContext";

import "../styles/projeto2.css";

export default function Projetos2() {
  const { t } = useLanguage();

  return (
    <section id="projetos" className="section section--alt">
      <div className="container">
        <RevealOnScroll className="texto-projetos2">
          <RevealOnScroll className="section-heading align-left">
            <SectionTitle>{t.projects.title}</SectionTitle>
          </RevealOnScroll>

          <div className="projects-list">
            {t.projects.list.map((projeto) => (
              <ProjectCard
                key={projeto.id}
                id={projeto.id}
                title={projeto.title}
                stack={projeto.stack}
                description={projeto.description}
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
