import type { ProjectLinks as ProjectLinksData } from "../data/portfolio";

export default function ProjectLinks({
  name,
  links,
  className = "",
}: {
  name: string;
  links: ProjectLinksData;
  className?: string;
}) {
  const { product, company, live, source, source2, source2Label } = links;
  if (!product && !company && !live && !source && !source2) return null;

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.86rem] ${className}`}>
      {product ? (
        <a href={product} target="_blank" rel="noopener noreferrer" className="inline-link">
          Product website<span className="sr-only"> for {name} (opens in a new tab)</span>
        </a>
      ) : null}
      {company ? (
        <a href={company} target="_blank" rel="noopener noreferrer" className="inline-link">
          Company website<span className="sr-only"> for {name} (opens in a new tab)</span>
        </a>
      ) : null}
      {live ? (
        <a href={live} target="_blank" rel="noopener noreferrer" className="inline-link">
          Live site<span className="sr-only"> for {name} (opens in a new tab)</span>
        </a>
      ) : null}
      {source ? (
        <a href={source} target="_blank" rel="noopener noreferrer" className="inline-link">
          {source2 ? "Source (web)" : "Source"}
          <span className="sr-only"> for {name} on GitHub (opens in a new tab)</span>
        </a>
      ) : null}
      {source2 ? (
        <a href={source2} target="_blank" rel="noopener noreferrer" className="inline-link">
          {source2Label ?? "Source (secondary)"}
          <span className="sr-only"> for {name} on GitHub (opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}
