import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Github, Play } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Section, SectionTitle } from "../components/ui/Section";
export function CaseStudy({ project, setRoute }) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { title, metrics, links } = project;
  function back() {
    setRoute("home");
    requestAnimationFrame(() =>
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "instant" }),
    );
  }
  return (
    <main className="case-study">
      <article>
        <header className="shell pt-6 pb-9">
          <button className="link mb-8" onClick={back}>
            <ArrowLeft /> Selected work
          </button>
          <div className="meta">
            {metrics.status} · {metrics.architecture}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 mt-3">
            <h1>{title}</h1>
            <div className="flex gap-3">
              <Button href={links.demo}>
                Live demo <ArrowUpRight size={16} />
              </Button>
              <Button variant="secondary" href={links.github}>
                <Github size={16} />
                Source
              </Button>
            </div>
          </div>
          <p className="mt-6 text-lg">{project.shortDesc}</p>
          <p className="meta mt-4">{project.tags.join(" · ")}</p>
        </header>
        <div className="shell">
          {isVideoPlaying ? (
            <video
              playsInline
              controls
              autoPlay
              aria-label={title + " demo"}
              className="w-full aspect-video bg-black rounded-lg"
              src={project.video}
            />
          ) : (
            <button
              onClick={() => setIsVideoPlaying(true)}
              className="relative block w-full"
            >
              <img
                className="w-full aspect-video object-contain bg-black rounded-lg"
                src={project.image}
                alt={title + " interface"}
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="link px-5 bg-[var(--paper)] rounded-md border border-white/30">
                  <Play /> Play demo
                </span>
              </span>
            </button>
          )}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-8">
            {Object.entries({
              time: "Dev time",
              loc: "Est. LOC",
              endpoints: "Endpoints",
              collections: "Collections",
            }).map(([key, label]) => (
              <div key={key}>
                <dt className="meta">{label}</dt>
                <dd className="text-xl text-white">{metrics[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
        {["overview", "problem", "solution"].map((key) => (
          <Section key={key} className="split">
            <h2 className="capitalize">{key}</h2>
            <p className="md:text-lg">{project[key]}</p>
          </Section>
        ))}
        <Section className="split">
          <SectionTitle title="System architecture" />
          <dl>
            {project.architectureNodes.map((node) => (
              <div
                key={node.id}
                className="flex justify-between flex-wrap gap-x-4 py-3 border-b border-white/15"
              >
                <dt>{node.label}</dt>
                <dd className="meta !mt-0">{node.tech}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section className="split">
          <SectionTitle title="Challenges solved" />
          <div className="space-y-8">
            {project.challenges.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section className="split">
          <SectionTitle title="Takeaway" />
          <div>
            <p className="text-xl">{project.lessons}</p>
            <button className="mt-8 link accent" onClick={back}>
              <ArrowLeft /> Back to selected work
            </button>
          </div>
        </Section>
      </article>
    </main>
  );
}
