import { DATA } from "../../data/portfolioData";
import { Section } from "../ui/Section";
export const Principles = () => (
  <Section id="principles" className="!border-0 !py-0">
    <details>
      <summary>How I build</summary>
      <div className="pair">
        {DATA.principles.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </details>
  </Section>
);
