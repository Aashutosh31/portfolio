import { DATA } from "../../data/portfolioData";
import { Section } from "../ui/Section";
export const Roadmap = () => (
  <Section id="roadmap" className="!border-0 !py-0">
    <details>
      <summary>Learning roadmap</summary>
      <div className="pair">
        {DATA.roadmap.map((item) => (
          <article key={item.topic}>
            <h3>{item.topic}</h3>
            <p>{item.reason}</p>
            {item.target && (
              <p className="meta mt-2">
                {item.current} → {item.target} · {item.progress}%
              </p>
            )}
          </article>
        ))}
      </div>
    </details>
  </Section>
);
