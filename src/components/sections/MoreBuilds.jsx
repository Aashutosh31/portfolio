import { ArrowUpRight } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
import { ProjectLinks } from "./ProjectLinks";

export const MoreBuilds = () => (
  <Section id="more-builds" className="!py-9">
    <SectionTitle title="Additional work" />
    {DATA.otherProjects.map((project) => (
      <article className="row !pt-4" key={project.id} id={project.id} tabIndex={-1}>
        <div>
          <h3>{project.title}</h3>
          <p className="meta">{project.category}</p>
        </div>
        <div className="grid lg:grid-cols-[1fr_9rem] gap-x-4">
          <div>
            <p>{project.shortDesc}</p>
            <p className="meta mt-1">{project.tags.join(" · ")}</p>
          </div>
          <ProjectLinks project={project} className="lg:flex-col lg:items-end" />
        </div>
      </article>
    ))}
  </Section>
);

export function DesktopTools() {
  const { dotfiles, plugins } = DATA.desktopTools;
  return (
    <Section id="desktop-tools">
      <SectionTitle title="Linux desktop tools" />
      <div className="grid gap-8 md:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h3>{dotfiles.title}</h3>
          <p>{dotfiles.desc}</p>
          <a className="link accent mt-2" href={dotfiles.href} target="_blank" rel="noreferrer">
            Explore dotfiles <ArrowUpRight />
          </a>
        </div>
        <div>
          <h3 className="mb-3">Omarchy plugins</h3>
          <ul className="divide-y divide-white/10">
            {plugins.map(({ title, desc, href }) => (
              <li key={href}>
                <a className="grid lg:grid-cols-[9rem_1fr] gap-x-3 gap-y-1 py-3" href={href} target="_blank" rel="noreferrer">
                  <span className="font-semibold text-sm leading-6">
                    {title} <ArrowUpRight className="inline" size={15} />
                  </span>
                  <span className="text-sm leading-6 text-[var(--muted)]">{desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function RecognitionEntry({ item }) {
  const content = (
    <>
      <div className="meta mb-2">
        {item.label} · {item.meta}
      </div>
      <h3>
        {item.title} {item.href && <ArrowUpRight className="inline" size={18} />}
      </h3>
      <p>{item.desc}</p>
      {item.badge && (
        <img
          onError={(e) => (e.currentTarget.hidden = true)}
          loading="lazy"
          className="mt-3 max-h-12"
          src={item.badge}
          alt="XERJ contributor badge"
        />
      )}
    </>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <article>{content}</article>
  );
}

export const Recognition = () => (
  <Section id="recognition">
    <SectionTitle title="Recognition & communities" />
    <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3">
      {DATA.recognition.map((item) => (
        <RecognitionEntry key={item.id} item={item} />
      ))}
    </div>
  </Section>
);
