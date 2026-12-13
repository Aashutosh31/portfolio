import { DATA } from "../../data/portfolioData";
import { Section } from "../ui/Section";
export const Roadmap = () => (
  <Section id="roadmap" className="!border-0 !py-0">
    <details id="dashboard">
      <summary>Learning roadmap</summary>
      <dl className="mb-6">
        <dt className="font-semibold">Studying</dt>
        <dd>{DATA.currently.learning.join(" · ")}</dd>
        <dt className="mt-3 font-semibold">Exploring</dt>
        <dd>{DATA.currently.exploring.join(" · ")}</dd>
      </dl>
      <div className="pair">
        {DATA.roadmap.map((item) => (
          <article key={item.topic}>
            <h3>{item.topic}</h3>
            <p>{item.reason}</p>
          </article>
        ))}
      </div>
    </details>
  </Section>
);
