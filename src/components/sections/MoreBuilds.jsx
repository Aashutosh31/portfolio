import { ArrowUpRight } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";

export const MoreBuilds = () => (
  <Section id="more-builds">
    <SectionTitle title="More builds" />
    {[DATA.latestBuild, ...DATA.otherProjects].map((p) => (
      <article className="row" key={p.id}>
        <div>
          <h3>{p.title}</h3>
          <p className="meta">
            {p.category || "New release"}
            {p.status && " · " + p.status}
          </p>
        </div>
        <div className="grid lg:grid-cols-[1fr_10rem] gap-3">
          <div>
            <p>{p.shortDesc}</p>
            <p className="meta mt-2">{[...p.tags, p.meta].join(" · ")}</p>
          </div>
          <div className="flex lg:flex-col lg:items-end gap-x-5 flex-wrap">
            {Object.entries(p.links).map(([key, url]) => (
              <a
                key={key}
                className="link"
                href={url}
                target="_blank"
                rel="noreferrer"
              >
                {
                  {
                    amo: "Install on Firefox",
                    demo: "Visit",
                    github: "View source",
                  }[key]
                }{" "}
                <ArrowUpRight />
              </a>
            ))}
          </div>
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

export const Recognition = () => (
  <Section id="recognition">
    <SectionTitle title="Recognition & communities" />
    <div className="pair">
      {DATA.recognition.map((item) => (
        <a key={item.id} href={item.href} target="_blank" rel="noreferrer">
          <div className="meta mb-2">
            {item.label} · {item.meta}
          </div>
          <h3>
            {item.title} <ArrowUpRight className="inline" size={18} />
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
        </a>
      ))}
    </div>
  </Section>
);
