import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
const facts = DATA.personal.quickFacts;
export const About = () => (
  <Section id="about">
    <div className="split">
      <div>
        <SectionTitle title="About me" />
        <p className="meta">
          {facts.location}
          <br />
          {facts.degree}
          <br />
          {facts.yearsBuilding} building
          <br />
          {facts.primaryStack}
        </p>
      </div>
      <p>{DATA.personal.about}</p>
    </div>
    <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
      {DATA.stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse">
          <dt className="meta">{s.label}</dt>
          <dd className="display text-3xl text-[var(--ink)] mb-2">
            {s.value}
            {s.suffix}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);
