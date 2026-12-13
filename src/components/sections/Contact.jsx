import { ArrowUpRight } from "lucide-react";
import { DATA } from "../../data/portfolioData";
import { Badge } from "../ui/Badge";
import { Section } from "../ui/Section";
const { socials, name } = DATA.personal;
export function Contact({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <Section id="contact">
      <Badge>Open to opportunities</Badge>
      <Heading className="mt-5 mb-4 text-4xl md:text-6xl">
        Let’s build something.
      </Heading>
      <p className="max-w-lg">
        I’m open to software engineering internships and open-source
        collaborations. If you’d like to talk about a project, email me.
      </p>
      <a
        href={"mailto:" + socials.email}
        className="inline-flex items-center gap-2 accent text-lg sm:text-3xl tracking-tight mt-7 mb-12 min-h-11 hover:underline"
      >
        {socials.email}
        <ArrowUpRight size={20} />
      </a>
      <footer className="flex flex-wrap-reverse justify-between items-center gap-5 pt-6 border-t border-white/15">
        <span className="meta">
          © {new Date().getFullYear()} {name} · Built with React &amp; Tailwind
        </span>
        <div className="flex flex-wrap gap-x-6">
          {Object.entries({
            linkedin: "LinkedIn",
            github: "GitHub",
            twitter: "Twitter",
            devto: "DEV.to",
            medium: "Medium",
          }).map(([key, label]) => (
            <a
              className="link"
              key={key}
              href={socials[key]}
              target="_blank"
              rel="noreferrer"
            >
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </footer>
    </Section>
  );
}
