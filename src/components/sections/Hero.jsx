import { useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { DATA } from "../../data/portfolioData";

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});
function LocalClock() {
  const [time, setTime] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = setInterval(
      () => setTime(localTime.format(new Date())),
      10000,
    );
    return () => clearInterval(timer);
  }, []);
  const [hour, minute] = time.split(":").map(Number);
  return (
    <figure className="hidden md:grid justify-items-center gap-5 lg:mr-10">
      <svg
        width="180"
        height="180"
        viewBox="-90 -90 180 180"
        aria-hidden="true"
      >
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 6})`}
            d={i % 5 ? "M0 -86v5" : "M0 -86v12"}
            stroke="currentColor"
            opacity={i % 5 ? 0.32 : 0.9}
            strokeWidth={i % 5 ? 1.3 : 2}
          />
        ))}
        <path
          d="M0 0V-43"
          stroke="currentColor"
          strokeWidth="4"
          transform={`rotate(${hour * 30 + minute / 2})`}
        />
        <path
          d="M0 12V-65"
          stroke="var(--accent)"
          strokeWidth="2"
          transform={`rotate(${minute * 6})`}
        />
        <circle r="4" fill="var(--accent)" />
      </svg>
      <figcaption className="meta">
        {DATA.personal.quickFacts.location} · {time} IST
      </figcaption>
    </figure>
  );
}
export function Hero() {
  const { name, role, subhead, socials } = DATA.personal;
  return (
    <section className="shell intro">
      <div>
        <Badge>Open to software internships</Badge>
        <h1 className="mt-5">{name}</h1>
        <p className="display role">{role}</p>
        <p className="mt-5 max-w-[54ch] md:text-lg">{subhead}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-4 mt-7 items-center">
          <Button href="#projects">
            View work <ArrowDown size={16} />
          </Button>
          <Button href="#contact" variant="secondary">
            Contact me <ArrowUpRight size={16} />
          </Button>
          <div className="flex items-center sm:ml-3 text-[var(--muted)]">
            {[
              [Github, "GitHub", socials.github],
              [Linkedin, "LinkedIn", socials.linkedin],
              [Twitter, "Twitter", socials.twitter],
            ].map(([Icon, label, url]) => (
              <a
                key={label}
                href={url}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="p-3 first:pl-0"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <LocalClock />
    </section>
  );
}
