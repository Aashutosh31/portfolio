import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
const years = [...new Set(DATA.timeline.map((item) => item.year))];
export const Timeline = () => (
  <Section id="journey" className="split">
    <SectionTitle title="Engineering journey" />
    <div id="building-in-public">
      {years.map((year) => (
        <details key={year}>
          <summary>{year}</summary>
          {DATA.timeline
            .filter((item) => item.year === year)
            .map((item) => (
              <article key={item.title} className="mb-5">
                {item.date && <div className="meta mb-1">{item.date} {year}</div>}
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
        </details>
      ))}
    </div>
  </Section>
);
