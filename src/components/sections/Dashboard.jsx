import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
export const Dashboard = () => (
  <Section id="dashboard" className="split">
    <SectionTitle title="Current focus" />
    <div>
      <p>{DATA.currently.focus}</p>
      <dl className="mt-5">
        {["building", "learning", "exploring"].map((key) => (
          <div key={key} className="row">
            <dt className="capitalize">{key}</dt>
            <dd className="!mt-0">{DATA.currently[key].join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);
