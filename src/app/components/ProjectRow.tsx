import Image from "next/image";
import type { Project } from "../data/portfolio";
import ProjectLinks from "./ProjectLinks";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <li id={`project-${project.slug}`}>
      <article className="flex h-full flex-col">
        {project.screenshot ? (
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-hairline bg-ground">
            <Image
              src={project.screenshot}
              alt={`${project.name} screenshot`}
              fill
              sizes="(min-width: 768px) 540px, 100vw"
              className={
                project.screenshotFit === "contain"
                  ? "object-contain p-2"
                  : "object-cover object-top"
              }
            />
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-[1.18rem] font-bold tracking-[-0.018em] text-ink">
            {project.name}
            {project.status ? (
              <span className="ml-2 text-[0.8rem] font-medium text-accent">
                · {project.status}
              </span>
            ) : null}
          </h3>
          <p className="tabular text-[0.82rem] text-ink-tertiary">
            <time>{project.period}</time>
          </p>
        </div>

        <p className="mt-2 max-w-[58ch] text-[0.95rem] leading-[1.58] text-ink-secondary">
          {project.summary}
        </p>

        <div className="mt-auto pt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[0.82rem]">
          <p className="text-ink-tertiary">{project.tech.slice(0, 5).join(" · ")}</p>
          <ProjectLinks name={project.name} links={project.links} />
        </div>
      </article>
    </li>
  );
}
