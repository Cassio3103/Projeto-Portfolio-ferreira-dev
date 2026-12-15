import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";

import { useLanguage } from "./LanguageContext";
import { projectExtras } from "../data/projects";

interface ProjectCardProps {
  id: string;
  title: string;
  stack: string;
  description: string;
}

export default function ProjectCard({
  id,
  title,
  stack,
  description,
}: ProjectCardProps) {
  const { t } = useLanguage();

  const extras = projectExtras[id] ?? {};

  // "Go • ESP32 • C++" vira ["Go", "ESP32", "C++"]
  const tags = stack
    .split("•")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const textRef = useRef<HTMLParagraphElement>(null);

  // Só mostra "Ver mais" se o texto realmente passa do limite de linhas
  useEffect(() => {
    const element = textRef.current;

    if (!element) return;

    const check = () => {
      if (!expanded) {
        setOverflowing(element.scrollHeight > element.clientHeight + 1);
      }
    };

    check();

    const observer = new ResizeObserver(check);
    observer.observe(element);

    return () => observer.disconnect();
  }, [description, expanded]);

  return (
    <article className="project-card">
      {extras.image && !imageFailed && (
        <div className="project-media">
          <img
            src={extras.image}
            alt={title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}

      <div className="project-body">
        <h3>{title}</h3>

        <ul className="project-tags">
          {tags.map((tag) => (
            <li key={tag} className="project-tag">
              {tag}
            </li>
          ))}
        </ul>

        <p
          ref={textRef}
          className={`project-description ${expanded ? "expanded" : ""}`}
        >
          {description}
        </p>

        <div className="project-actions">
          {(overflowing || expanded) && (
            <button
              type="button"
              className="project-toggle"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? t.projects.viewLess : t.projects.viewMore}

              <HiChevronDown aria-hidden="true" />
            </button>
          )}

          {extras.repo && (
            <a
              href={extras.repo}
              target="_blank"
              rel="noreferrer"
              className="btn secondary project-repo"
            >
              <FaGithub aria-hidden="true" />
              {t.projects.code}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
