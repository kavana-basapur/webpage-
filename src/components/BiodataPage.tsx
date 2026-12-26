import {Pencil, Printer} from 'lucide-react';
import {PortfolioData} from '../types/portfolio';

interface BiodataPageProps {
  data: PortfolioData;
  onOpenEditor: () => void;
}

export function BiodataPage({data, onOpenEditor}: BiodataPageProps) {
  const emailHref = data.email.trim() ? `mailto:${data.email.trim()}` : '';
  const phoneHref = data.phone.trim() ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : '';

  const rows: Array<{label: string; value: string; type?: 'email' | 'phone'}> = [
    {label: 'Full Name', value: data.fullName},
    {label: 'Date of Birth', value: data.biodata.dateOfBirth},
    {label: 'Gender', value: data.biodata.gender},
    {label: 'Nationality', value: data.biodata.nationality},
    {label: 'Languages Known', value: data.biodata.languages},
    {label: 'Address', value: data.biodata.address},
    {label: 'Email', value: data.email, type: 'email'},
    {label: 'Phone', value: data.phone, type: 'phone'},
  ];

  return (
    <div className="mx-auto max-w-[960px] px-5 py-10 sm:px-8 sm:py-14">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-[var(--color-ink-muted)]">
          Personal Bio-data &amp; Declaration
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
            <span>Print Bio-data</span>
          </button>
        </div>
      </div>

      <article className="print-sheet rounded-2xl border border-[var(--color-line)] bg-white px-6 py-10 sm:px-12 sm:py-14">
        <header className="border-b border-[var(--color-line)] pb-6">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Bio-data
          </h1>
          <p className="mt-2 text-sm font-medium text-[var(--color-accent)]">{data.fullName}</p>
        </header>

        <section className="mt-8">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Personal Details
          </h2>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <tbody className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="w-[36%] bg-[var(--color-canvas)] px-4 py-3.5 font-semibold text-[var(--color-ink)] sm:w-[32%]"
                    >
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-[var(--color-ink-secondary)]">
                      {!row.value.trim() ? (
                        <span className="text-[var(--color-ink-muted)] italic">Not added yet</span>
                      ) : row.type === 'email' ? (
                        <a
                          href={emailHref}
                          className="font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                        >
                          {row.value}
                        </a>
                      ) : row.type === 'phone' ? (
                        <a
                          href={phoneHref}
                          className="tabular-nums font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className={row.label === 'Date of Birth' ? 'tabular-nums' : undefined}>
                          {row.value}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="no-print mt-3 text-xs text-[var(--color-ink-muted)]">
            Privacy tip: Before publishing a site online, consider leaving out your exact home
            address and date of birth.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">Hobbies</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-ink-secondary)]">
            {data.biodata.hobbies.map((hobby, idx) => (
              <li key={`${hobby}-${idx}`}>{hobby}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-[var(--color-line)] pt-7">
          <h2 className="font-display text-lg font-semibold text-[var(--color-ink)]">
            Declaration
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
            I hereby declare that the information furnished above is true to the best of my
            knowledge and belief.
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
