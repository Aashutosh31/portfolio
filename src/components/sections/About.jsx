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
  </Section>
);
