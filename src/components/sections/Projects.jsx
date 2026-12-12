import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
import { Card } from "../ui/Card";

export const Projects = ({ setRoute }) => (
  <Section id="projects" className="!pt-10">
    <SectionTitle title="Selected work" />
    <div className="pair">
      {DATA.projects.map((project, i) => (
        <Card key={project.id}>
          <div
            className="preview"
            style={{ backgroundColor: i ? "#b3aac7" : undefined }}
          >
            <img
              src={project.image}
              alt={
                i
                  ? "ARC-AI workspace showing chat history and a comparison of quantum entanglement and molecular bonding"
                  : "WebChat communities, profile and group call screens"
              }
            />
          </div>
          <div className="flex items-center justify-between mt-6 gap-3">
            <h3 className="text-2xl font-semibold">{project.title}</h3>
            <span className="meta">{project.metrics.status}</span>
          </div>
          <p>{project.shortDesc}</p>
          <p className="meta mt-4">{project.tags.join(" · ")}</p>
          <div className="flex flex-wrap gap-x-5 mt-4">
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
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="relative link"
            >
              Live demo <ArrowUpRight />
            </a>
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="relative link"
            >
              <Github /> Source
            </a>
          </div>
        </Card>
      ))}
    </div>
  </Section>
);
