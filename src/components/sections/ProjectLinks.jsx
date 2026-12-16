import { ArrowUpRight } from "lucide-react";

const labels = { amo: "Install on Firefox", demo: "Visit", github: "View source" };

export function ProjectLinks({ project, className = "" }) {
  const links = Object.entries(project.links);
  if (!links.length) return null;
  return (
    <div className={`flex flex-wrap gap-x-4 ${className}`}>
      {links.map(([key, url]) => (
        <a
          key={key}
          className="link"
          href={url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${labels[key]} — ${project.title}`}
        >
          {labels[key]} <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
