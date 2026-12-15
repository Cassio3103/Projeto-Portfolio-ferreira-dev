import type { CSSProperties, ReactElement } from "react";

import {
  FaDocker,
  FaGitAlt,
  FaGithubAlt,
  FaJava,
} from "react-icons/fa";

import {
  SiCplusplus,
  SiGrafana,
  SiMysql,
  SiPostgresql,
  SiPrometheus,
  SiSpringboot,
} from "react-icons/si";

import RevealOnScroll from "./RevealOnScroll";
import SectionTitle from "./SectionTitle";
import { useLanguage } from "./LanguageContext";
import {FaGolang } from "react-icons/fa6";

interface Tecnologia {
  nome: string;
  icon: ReactElement;
}

interface GrupoStack {
  categoria: string;
  descricao: string;
  tecnologias: Tecnologia[];
}

interface TechTrackStyle extends CSSProperties {
  "--items-count": number;
}

export default function Skills() {
  const { t } = useLanguage();

  const stack: GrupoStack[] = [
    {
      categoria: t.skills.categories.languages,
      descricao: t.skills.descriptions.languages,
      tecnologias: [
        { nome: "Golang", icon: <FaGolang color="#3776ab" /> },
        { nome: "Java", icon: <FaJava color="#007396" /> },
        { nome: "Spring Boot", icon: <SiSpringboot color="#5b9d2f" /> },
        { nome: "C/C++", icon: <SiCplusplus color="#ab57ef" /> },
      ],
    },
    {
      categoria: t.skills.categories.databases,
      descricao: t.skills.descriptions.databases,
      tecnologias: [
        { nome: "MySQL", icon: <SiMysql color="#4479a1" /> },
        { nome: "PostgreSQL", icon: <SiPostgresql color="#336791" /> },
      ],
    },
    {
      categoria: t.skills.categories.tools,
      descricao: t.skills.descriptions.tools,
      tecnologias: [
        { nome: "Docker", icon: <FaDocker color="#2496ed" /> },
        { nome: "Prometheus", icon: <SiPrometheus color="#f05032" /> },
        { nome: "Grafana", icon: <SiGrafana color="#e7db29" /> },
        { nome: "Git/GitHub", icon: <FaGitAlt color="#f05032" /> },
        { nome: "GitHub Actions", icon: <FaGithubAlt color="#010101" /> },
      ],
    },
  ];

  return (
    <section id="tecnologias" className="section">
      <div className="container">
        <RevealOnScroll className="section-heading">
          <SectionTitle>{t.skills.title}</SectionTitle>

          <p>{t.skills.subtitle}</p>
        </RevealOnScroll>

        <div className="skills-carousel-stack">
          {stack.map((grupo, grupoIndex) => {
            const loopTecnologias = [
              ...grupo.tecnologias,
              ...grupo.tecnologias,
              ...grupo.tecnologias,
            ];

            return (
              <RevealOnScroll
                key={grupo.categoria}
                className="skills-row"
                delay={grupoIndex * 120}
              >
                <div className="skills-row-header">
                  <h3>{grupo.categoria}</h3>
                  <p>{grupo.descricao}</p>
                </div>

                <div
                  className="tech-carousel"
                  aria-label={`${t.skills.carouselLabel} ${grupo.categoria}`}
                >
                  <div
                    className={`tech-track ${
                      grupoIndex % 2 === 1 ? "reverse" : ""
                    }`}
                    style={
                      {
                        "--items-count": grupo.tecnologias.length,
                      } as TechTrackStyle
                    }
                  >
                    {loopTecnologias.map((tech, index) => (
                      <div
                        key={`${tech.nome}-${index}`}
                        className="tech-badge"
                      >
                        <span className="tech-icon">{tech.icon}</span>
                        {tech.nome}
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
