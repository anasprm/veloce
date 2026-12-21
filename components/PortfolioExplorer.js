"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import projects from "../assets/projects.json";
import { useLocale } from "./LocaleProvider";

const filters = [
  ["all", "All work"],
  ["live", "Live implementation"],
  ["concept", "Concept studies"],
];

export default function PortfolioExplorer() {
  const [filter, setFilter] = useState("all");
  const { t } = useLocale();
  const visibleProjects = useMemo(
    () => projects.filter((project) => filter === "all" || (filter === "live" ? project.status === "Live" : project.status !== "Live")),
    [filter]
  );

  return (
    <section className="section work-main-section">
      <div className="wrap">
        <div className="portfolio-toolbar" aria-label={t("Filter portfolio")}>
          {filters.map(([id, label]) => (
            <button
              className="portfolio-filter"
              type="button"
              key={id}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {t(label)}
            </button>
          ))}
        </div>
        <div className="work-concept-list">
          {visibleProjects.map((project, index) => {
            const isLive = project.status === "Live";
            return (
              <article className="work-concept portfolio-project" key={project.title}>
                <div className="work-concept-image">
                  <Image
                    src={project.assets[0]}
                    alt={t(project.summary)}
                    width={1200}
                    height={800}
                    sizes="(max-width: 760px) 100vw, 65vw"
                    priority={index === 0}
                  />
                  <span className="project-index">
                    <span>0{index + 1}</span> / {t(isLive ? "LIVE INTERNAL PROJECT" : "CONCEPT STUDY")}
                  </span>
                </div>
                <div className="work-concept-copy">
                  <p className="eyebrow">{t(project.category)}</p>
                  <h2>{t(project.title)}</h2>
                  <p>{t(project.summary)}</p>
                  <p>{t(project.exploration)}</p>
                  <ul className="scope-list">
                    {project.scope.map((item) => <li key={item}>{t(item)}</li>)}
                  </ul>
                  {isLive ? (
                    <Link className="text-link" href="/work/veloce">{t("Open project details")} <span aria-hidden="true">↗</span></Link>
                  ) : (
                    <span className="concept-disclaimer">{t("Self-initiated concept · No client outcomes claimed")}</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
