import {ArrowRight, BookOpen} from 'lucide-react';
import {useState} from 'react';
import {DEFAULT_HERO_IMAGE} from '../data/defaultPortfolio';
import {PageId, PortfolioData} from '../types/portfolio';

interface HomePageProps {
  data: PortfolioData;
  onNavigate: (page: PageId) => void;
}

const SECTION_LINKS: Array<{
  num: string;
  id: PageId;
  title: string;
  summary: string;
}> = [
  {
    num: '01',
    id: 'resume',
    title: 'Resume',
    summary: 'Career objective, educational qualifications, technical skills, and academic projects.',
  },
  {
    num: '02',
    id: 'biodata',
    title: 'Bio-data',
    summary: 'Personal overview, languages known, interests, and formal declaration.',
  },
  {
    num: '03',
    id: 'contact',
    title: 'Contact',
    summary: 'Send a message directly or connect via email, phone, LinkedIn, and GitHub.',
  },
];

export function HomePage({data, onNavigate}: HomePageProps) {
  const [imageError, setImageError] = useState(false);
  const heroImage = data.photoDataUrl || DEFAULT_HERO_IMAGE;
  const isCustomPhoto = Boolean(data.photoDataUrl);

  const metaParts = [data.role, data.location].filter((v) => v.trim().length > 0);

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-16">
      {/* Split-Screen Editorial Hero */}
      <section className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white lg:grid-cols-12">
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:col-span-7 lg:px-14">
          {metaParts.length > 0 && (
            <p className="mb-4 text-sm font-medium text-[var(--color-accent)]">
              {metaParts.join(' · ')}
            </p>
          )}

          <h1 className="font-display text-balance text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-[var(--color-ink)]">
            {data.fullName}
          </h1>

          <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.7] text-[var(--color-ink-secondary)] sm:text-base">
            {data.heroSummary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
            >
              <span>View My Resume</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer whitespace-nowrap border-b border-[var(--color-line)] pb-1 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink)]"
            >
              Get in Touch
            </button>
          </div>
        </div>

        <div className="relative min-h-[280px] bg-[var(--color-surface-muted)] sm:min-h-[360px] lg:col-span-5 lg:min-h-full">
          {!imageError ? (
            <img
              src={heroImage}
              alt={isCustomPhoto ? data.fullName : 'Minimal study desk with navy notebooks and ceramic mug'}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`h-full w-full object-cover ${isCustomPhoto ? 'object-top' : 'object-center'}`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#eef2f9] to-[#dde4f2] p-8 text-center">
              <BookOpen className="mb-3 h-10 w-10 text-[var(--color-ink)] opacity-60" />
              <p className="font-display text-lg font-medium text-[var(--color-ink)]">
                {data.fullName}
              </p>
              <p className="mt-1 text-xs text-[var(--color-ink-muted)]">{data.role}</p>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Section Index Row */}
      <section aria-label="Portfolio sections" className="mt-12 grid grid-cols-1 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {SECTION_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="group flex cursor-pointer flex-col items-start py-8 text-left transition-colors duration-150 md:px-8 md:first:pl-0 md:last:pr-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink)]"
          >
            <span className="tabular-nums text-xs font-semibold text-[var(--color-accent)]">
              {item.num}.
            </span>
            <h2 className="font-display mt-2 flex items-center gap-2 text-2xl font-semibold text-[var(--color-ink)] transition-colors duration-150 group-hover:text-[var(--color-accent)]">
              <span>{item.title}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
              {item.summary}
            </p>
          </button>
        ))}
      </section>

      {/* Quick Snapshot Strip */}
      <section className="mt-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-[var(--color-ink-muted)]">Core Technical Skills</p>
          <p className="mt-2 text-[15px] font-medium text-[var(--color-ink)]">
            {data.skills.length > 0 ? data.skills.join('  ·  ') : 'Add your technical skills in Edit Profile'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('resume')}
          className="cursor-pointer self-start whitespace-nowrap text-sm font-semibold text-[var(--color-accent)] transition-colors hover:text-[var(--color-ink)] sm:self-auto"
        >
          See full qualifications
        </button>
      </section>
    </div>
  );
}
