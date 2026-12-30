import { educationEntries } from "../data/about";
import { skillGroups } from "../data/skills";

const toSentenceCase = (label: string) => label.charAt(0) + label.slice(1).toLowerCase();

export default function Background() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-t border-hairline bg-band py-16 sm:py-24">
      <div className="shell grid gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-20">
        <div>
          <h2 id="skills-heading" className="display-section pb-6 border-b border-hairline">
            Technical stack
          </h2>

          <dl className="divide-y divide-hairline">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-1.5 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="text-[0.875rem] font-medium text-ink-tertiary">
                  {toSentenceCase(group.label)}
                </dt>
                <dd className="text-[0.95rem] leading-[1.58] text-ink">
                  {group.skills.map((skill) => skill.name).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="display-section pb-6 border-b border-hairline">Education</h2>

          <div className="pt-6">
            {educationEntries.map((entry) => (
              <div key={entry.degree}>
                <h3 className="text-[1.14rem] leading-snug font-bold tracking-[-0.015em] text-ink">
                  {entry.degree}
                </h3>
                <p className="mt-1.5 text-[0.95rem] text-ink-secondary">
                  {entry.school}
                  {entry.period ? (
                    <span className="tabular text-[0.875rem] text-ink-tertiary">
                      {" "}· {entry.period}
                    </span>
                  ) : null}
                </p>

                {entry.gwa ? (
                  <p className="mt-5 flex items-baseline gap-2.5">
                    <span className="tabular text-[1.75rem] leading-none font-bold tracking-[-0.03em] text-ink">
                      {entry.gwa}
                    </span>
                    <span className="text-[0.875rem] font-medium text-ink-secondary">
                      Current running GWA
                    </span>
                  </p>
                ) : null}

                {entry.bullets.length > 0 ? (
                  <ul className="mt-5 space-y-2 text-[0.92rem] text-ink-secondary">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="tabular">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
