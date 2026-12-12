import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
export const Skills = () => (
  <Section id="skills" className="split">
    <SectionTitle title="Tech stack" />
    <dl>
      {Object.entries(DATA.skills).map(([key, list]) => (
        <div key={key} className="row first:border-0 first:pt-0">
          <dt className="capitalize font-semibold">
            {key === "database" ? "Databases" : key}
          </dt>
          <dd className="!mt-0">{list.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  </Section>
);
