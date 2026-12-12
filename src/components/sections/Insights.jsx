import { ArrowUpRight } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Section, SectionTitle } from "../ui/Section";
export const Insights = () => (
  <Section id="insights">
    <SectionTitle title="Engineering notes" />
    <div className="pair">
      {DATA.insights.map((item) => (
        <a href={item.href} target="_blank" rel="noreferrer" key={item.title}>
          <div className="meta mb-2">{item.readTime}</div>
          <h3>
            {item.title} <ArrowUpRight size={17} className="inline" />
          </h3>
          <p>{item.desc}</p>
        </a>
      ))}
    </div>
    <div className="flex gap-6 mt-6">
      {["devto", "medium"].map((k) => (
        <a
          key={k}
          className="link accent"
          target="_blank"
          rel="noreferrer"
          href={DATA.personal.socials[k]}
        >
          {k === "devto" ? "DEV.to" : "Medium"} <ArrowUpRight />
        </a>
      ))}
    </div>
  </Section>
);
