import { awardEntries } from "../data/about";

export default function Wins() {
  return (
    <section id="recognition" aria-labelledby="recognition-heading" className="border-t border-hairline bg-ground py-16 sm:py-24">
      <div className="shell">
        <h2 id="recognition-heading" className="display-section pb-8 border-b border-hairline">
          Recognition
        </h2>

        <ul className="divide-y divide-hairline">
          {awardEntries.map((award) => (
            <li
              key={`${award.title}-${award.period}`}
              className="grid gap-3 py-8 md:grid-cols-[minmax(0,170px)_minmax(0,1fr)_minmax(0,1.25fr)] md:gap-10"
            >
              <p className="tabular text-[0.875rem] text-ink-tertiary">{award.period}</p>

              <h3 className="text-[1.08rem] leading-snug font-semibold tracking-[-0.015em] text-ink">
                {award.title}
              </h3>

              <div>
                <p className="max-w-[60ch] text-[0.95rem] leading-[1.6] text-ink-secondary">
                  {award.summary}
                </p>
                {award.event || award.project || award.source ? (
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.86rem]">
                    {award.event ? (
                      <a
                        href={award.event}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        Event page
                        <span className="sr-only"> for {award.title} (opens in a new tab)</span>
                      </a>
                    ) : null}
                    {award.project ? (
                      <a
                        href={award.project}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        Live project
                        <span className="sr-only"> for {award.title} (opens in a new tab)</span>
                      </a>
                    ) : null}
                    {award.source ? (
                      <a
                        href={award.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        Source on GitHub
                        <span className="sr-only"> for {award.title} (opens in a new tab)</span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
