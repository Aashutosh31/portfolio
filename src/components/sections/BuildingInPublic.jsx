import { DATA } from "../../data/portfolioData";
import { Section } from "../ui/Section";
export const BuildingInPublic = () => (
  <Section id="building-in-public" className="!border-0 !pt-0">
    <details>
      <summary>Building in public</summary>
      {DATA.buildingInPublic.map((item) => (
        <article className="row" key={item.title}>
          <div className="meta">
            {item.date} · {item.type}
          </div>
          <div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </article>
      ))}
    </details>
  </Section>
);
