import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
import { ProjectLinks } from "./ProjectLinks";
import { Card } from "../ui/Card";

export const Projects = ({ setRoute }) => (
  <Section id="projects" className="!pt-6 md:!pt-9">
    <SectionTitle title="Selected work" />
    <div className="pair featured">
      {DATA.projects.map((project) => (
        <Card key={project.id}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <span className="meta">{project.metrics.status}</span>
          </div>
          <p className="mt-2 leading-relaxed">{project.engineering}</p>
          <div className="preview">
            <img
              src={project.image}
              alt={
                project.id === "arc-ai"
                  ? "ARC-AI workspace showing chat history and a Python solution for finding the median of two sorted arrays"
                  : "WebChat showing general chat, a voice room, and a shared screen"
              }
            />
          </div>
          <p className="meta mt-3 hidden md:block">{project.tags.join(" · ")}</p>
          <div className="project-actions flex flex-wrap gap-x-3 lg:gap-x-5 mt-2">
            <button
              className="link accent after:absolute after:inset-0 hover:underline"
              aria-label={`Read ${project.title} case study`}
              onClick={() => {
                setRoute(project.id);
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
            >
              Case study <ArrowRight />
            </button>
            <a
              aria-label={`Live demo — ${project.title}`}
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="relative link"
            >
              Live demo <ArrowUpRight />
            </a>
            <a
              aria-label={`${project.repoLabel} — ${project.title}`}
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="relative link"
            >
              <Github /> {project.repoLabel}
            </a>
          </div>
        </Card>
      ))}
    </div>
    <div className="pair mt-8 pt-7 border-t border-[var(--line)]">
      {DATA.selectedTools.map((tool) => (
        <article key={tool.id} id={tool.id} tabIndex={-1}>
          <div className="meta mb-2">{tool.category}</div>
          <h3>{tool.title}</h3>
          <p>{tool.shortDesc}</p>
          <ProjectLinks project={tool} className="mt-2" />
        </article>
      ))}
    </div>
  </Section>
);
