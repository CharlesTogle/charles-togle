import { experiences, projects, type Project } from "../data/portfolio";
import ProjectRow from "./ProjectRow";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toMonthIndex(part: string, year: number, isEnd: boolean): number {
  if (/present/i.test(part)) return Infinity;
  const month = MONTHS.findIndex((m) => part.includes(m));
  return year * 12 + (month >= 0 ? month : isEnd ? 11 : 0);
}

function periodRange(period: string): { start: number; end: number } {
  const [first, second = first] = period.split("–").map((s) => s.trim());
  const yearOf = (s: string) => Number(s.match(/\d{4}/)?.[0]);
  const endYear = yearOf(second) || yearOf(first);
  const startYear = yearOf(first) || endYear;
  return { start: toMonthIndex(first, startYear, false), end: toMonthIndex(second, endYear, true) };
}

function byDateDesc(a: Project, b: Project): number {
  const ra = periodRange(a.period);
  const rb = periodRange(b.period);
  return rb.end - ra.end || rb.start - ra.start;
}

export default function MoreBuilds() {
  const fromRoles = new Set(experiences.map((role) => role.projectSlug));
  const rest = projects.filter((project) => !fromRoles.has(project.slug)).sort(byDateDesc);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-hairline bg-band py-16 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-10">
          <h2 id="projects-heading" className="display-section">
            Selected projects
          </h2>
          <p className="tabular text-[0.875rem] text-ink-tertiary">{rest.length} builds</p>
        </div>

        <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          {rest.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </div>
    </section>
  );
}
