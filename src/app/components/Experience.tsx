import type { ReactNode } from "react";
import { experiences, projects, type ExperienceBullet } from "../data/portfolio";
import ProjectLinks from "./ProjectLinks";

function renderHighlightedBullet(bullet: ExperienceBullet): ReactNode {
  if (bullet.highlights.length === 0) return bullet.text;

  const escaped = bullet.highlights
    .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = bullet.text.split(pattern);
  const highlightSet = new Set(bullet.highlights);

  return parts.map((part, index) =>
    highlightSet.has(part) ? (
      <strong key={index} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-ground py-16 sm:py-24">
      <div className="shell">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8 border-b border-hairline">
          <h2 id="experience-heading" className="display-section">
            Experience
          </h2>
          <p className="tabular text-[0.875rem] text-ink-tertiary">
            4 roles · Sep 2025 – present
          </p>
        </div>

        <ol className="divide-y divide-hairline">
          {experiences.map((role) => {
            const project = role.projectSlug
              ? projects.find((item) => item.slug === role.projectSlug)
              : undefined;

            return (
              <li
                key={role.id}
                id={role.id}
                className="role-entry -mx-4 px-4 py-10 sm:py-12 rounded-xl"
              >
                <article className="grid gap-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-14">
                  <div className="lg:sticky lg:top-24 lg:self-start">
                    <h3 className="text-[1.35rem] leading-tight font-bold tracking-[-0.02em] text-ink">
                      {role.company}
                    </h3>

                    <p className="mt-1 text-[0.98rem] font-semibold text-ink-secondary">
                      {role.title}
                      {role.current ? (
                        <span className="ml-2 text-[0.82rem] font-medium text-accent">
                          · Current
                        </span>
                      ) : null}
                    </p>

                    <p className="tabular mt-1.5 text-[0.86rem] text-ink-tertiary">
                      <time>{role.period}</time> · {role.location}
                    </p>

                    {role.keyFigures.length > 0 ? (
                      <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-3.5 border-t border-hairline pt-4">
                        {role.keyFigures.map((fig) => (
                          <div key={`${role.id}-${fig.value}`} className="flex min-w-[82px] flex-col-reverse">
                            <dt className="mt-0.5 text-[0.76rem] leading-snug text-ink-tertiary">
                              {fig.label}
                            </dt>
                            <dd className="tabular text-[1.32rem] leading-tight font-bold tracking-[-0.028em] text-ink">
                              {fig.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}
                  </div>

                  <div>
                    <ul className="space-y-4 text-[1rem] leading-[1.64] text-ink-secondary">
                      {role.bullets.map((bullet) => (
                        <li key={bullet.text} className="max-w-[66ch]">
                          {renderHighlightedBullet(bullet)}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 text-[0.84rem]">
                      <p className="text-ink-tertiary">{role.tech.join(" · ")}</p>
                      {role.links ? (
                        <ProjectLinks name={role.company} links={role.links} />
                      ) : project ? (
                        <ProjectLinks name={project.name} links={project.links} />
                      ) : null}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
