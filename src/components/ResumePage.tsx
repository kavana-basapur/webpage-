import {ExternalLink, Pencil, Printer} from 'lucide-react';
import {PortfolioData} from '../types/portfolio';

interface ResumePageProps {
  data: PortfolioData;
  onOpenEditor: () => void;
}

function safeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    return '';
  }
  return '';
}

export function ResumePage({data, onOpenEditor}: ResumePageProps) {
  const phoneHref = data.phone.trim() ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : '';
  const emailHref = data.email.trim() ? `mailto:${data.email.trim()}` : '';
  const linkedinHref = safeExternalUrl(data.linkedinUrl);
  const githubHref = safeExternalUrl(data.githubUrl);

  return (
    <div className="mx-auto max-w-[960px] px-5 py-10 sm:px-8 sm:py-14">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-ink-muted)]">
          Curriculum Vitae &amp; Academic Profile
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--color-line)] bg-white px-4 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Details</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent)]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <article className="print-sheet rounded-2xl border border-[var(--color-line)] bg-white px-6 py-10 sm:px-12 sm:py-14">
        {/* Header block */}
        <header className="border-b border-[var(--color-line)] pb-7">
          <h1 className="font-display text-balance text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            {data.fullName}
          </h1>
          <p className="mt-2 text-sm font-medium text-[var(--color-accent)]">{data.role}</p>

          {(data.phone || data.email || data.location || linkedinHref || githubHref) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[var(--color-ink-secondary)]">
              {data.phone && (
                <a
                  href={phoneHref}
                  className="tabular-nums hover:text-[var(--color-accent)] hover:underline"
                >
                  {data.phone}
                </a>
              )}
              {data.phone && (data.email || data.location) && <span aria-hidden="true">·</span>}
              {data.email && (
                <a href={emailHref} className="hover:text-[var(--color-accent)] hover:underline">
                  {data.email}
                </a>
              )}
              {data.email && data.location && <span aria-hidden="true">·</span>}
              {data.location && <span>{data.location}</span>}
              {linkedinHref && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-accent)] hover:underline"
                  >
                    {data.linkedinLabel || 'LinkedIn'}
                  </a>
                </>
              )}
              {githubHref && (
                <>
                  <span aria-hidden="true">·</span>
                  <a
                    href={githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-accent)] hover:underline"
                  >
                    {data.githubLabel || 'GitHub'}
                  </a>
                </>
              )}
            </div>
          )}
        </header>

        {/* Career Objective */}
        <section className="mt-9">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Career Objective
          </h2>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.7] text-[var(--color-ink-secondary)]">
            {data.careerObjective}
          </p>
        </section>

        {/* Education */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Educational Qualifications
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[580px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-y border-[var(--color-line)] bg-[var(--color-canvas)]">
                  <th scope="col" className="px-3.5 py-3 font-semibold text-[var(--color-ink)]">
                    Qualification
                  </th>
                  <th scope="col" className="px-3.5 py-3 font-semibold text-[var(--color-ink)]">
                    Institution
                  </th>
                  <th scope="col" className="px-3.5 py-3 font-semibold text-[var(--color-ink)]">
                    Board / University
                  </th>
                  <th scope="col" className="px-3.5 py-3 font-semibold text-[var(--color-ink)]">
                    Year
                  </th>
                  <th scope="col" className="px-3.5 py-3 font-semibold text-[var(--color-ink)]">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-line)]">
                {data.education.map((item) => (
                  <tr key={item.id}>
                    <td className="px-3.5 py-3.5 font-medium text-[var(--color-ink)]">
                      {item.qualification}
                    </td>
                    <td className="px-3.5 py-3.5 text-[var(--color-ink-secondary)]">
                      {item.institution}
                    </td>
                    <td className="px-3.5 py-3.5 text-[var(--color-ink-secondary)]">
                      {item.board}
                    </td>
                    <td className="tabular-nums px-3.5 py-3.5 text-[var(--color-ink-secondary)]">
                      {item.year}
                    </td>
                    <td className="tabular-nums px-3.5 py-3.5 font-medium text-[var(--color-ink)]">
                      {item.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Technical Skills
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
            {data.skills.length > 0 ? data.skills.join('  ·  ') : 'No skills added yet.'}
          </p>
        </section>

        {/* Academic Projects */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Academic Projects
          </h2>
          <div className="mt-4 divide-y divide-[var(--color-line)]">
            {data.projects.map((project, idx) => {
              const link = safeExternalUrl(project.link);
              return (
                <div key={project.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                      {String(idx + 1).padStart(2, '0')}. {project.title}
                    </h3>
                    {link && (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                      >
                        <span>View Project</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {project.tools && (
                    <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)]">
                      {project.tools}
                    </p>
                  )}
                  <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {project.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Strengths */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">Strengths</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-ink-secondary)]">
            {data.strengths.map((strength, idx) => (
              <li key={`${strength}-${idx}`}>{strength}</li>
            ))}
          </ul>
        </section>

        {/* Declaration */}
        <section className="mt-10 border-t border-[var(--color-line)] pt-7">
          <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
            Declaration
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
            I declare that the information provided above is true and accurate to the best of my
            knowledge.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--color-ink)]">
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {data.declarationPlace && (
                <span>
                  <span className="text-[var(--color-ink-muted)]">Place:</span>{' '}
                  {data.declarationPlace}
                </span>
              )}
              <span className="tabular-nums">
                <span className="text-[var(--color-ink-muted)]">Date:</span> {data.declarationDate}
              </span>
            </div>
            <span className="font-display font-semibold">{data.fullName}</span>
          </div>
        </section>
      </article>
    </div>
  );
}
