/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {BiodataPage} from './components/BiodataPage';
import {ContactPage} from './components/ContactPage';
import {HomePage} from './components/HomePage';
import {Navbar} from './components/Navbar';
import {ProfileEditor} from './components/ProfileEditor';
import {ResumePage} from './components/ResumePage';
import {DEFAULT_PORTFOLIO} from './data/defaultPortfolio';
import {PageId, PortfolioData} from './types/portfolio';

const STORAGE_KEY = 'kavana_portfolio_v1';

function loadSavedPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const savedEdu =
      Array.isArray(parsed.education) && parsed.education.length > 0 ? parsed.education : null;
    const isOldPlaceholderEdu =
      savedEdu !== null &&
      savedEdu.some(
        (item) =>
          item.institution === 'College / Institute name' ||
          item.institution === 'Institution name' ||
          item.institution === 'School name'
      );

    return {
      ...DEFAULT_PORTFOLIO,
      ...parsed,
      location: parsed.location?.trim() ? parsed.location : DEFAULT_PORTFOLIO.location,
      email: parsed.email?.trim() ? parsed.email : DEFAULT_PORTFOLIO.email,
      phone: parsed.phone?.trim() ? parsed.phone : DEFAULT_PORTFOLIO.phone,
      declarationPlace: parsed.declarationPlace?.trim()
        ? parsed.declarationPlace
        : DEFAULT_PORTFOLIO.declarationPlace,
      biodata: {
        ...DEFAULT_PORTFOLIO.biodata,
        ...(parsed.biodata ?? {}),
        dateOfBirth: parsed.biodata?.dateOfBirth?.trim()
          ? parsed.biodata.dateOfBirth
          : DEFAULT_PORTFOLIO.biodata.dateOfBirth,
        gender: parsed.biodata?.gender?.trim()
          ? parsed.biodata.gender
          : DEFAULT_PORTFOLIO.biodata.gender,
        nationality: parsed.biodata?.nationality?.trim()
          ? parsed.biodata.nationality
          : DEFAULT_PORTFOLIO.biodata.nationality,
        address: parsed.biodata?.address?.trim()
          ? parsed.biodata.address
          : DEFAULT_PORTFOLIO.biodata.address,
      },
      education: savedEdu && !isOldPlaceholderEdu ? savedEdu : DEFAULT_PORTFOLIO.education,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PORTFOLIO.projects,
      skills: Array.isArray(parsed.skills) ? parsed.skills : DEFAULT_PORTFOLIO.skills,
      strengths: Array.isArray(parsed.strengths) ? parsed.strengths : DEFAULT_PORTFOLIO.strengths,
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [data, setData] = useState<PortfolioData>(() => loadSavedPortfolio());
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors (e.g. very large uploaded images)
    }
  }, [data]);

  useEffect(() => {
    const pageTitles: Record<PageId, string> = {
      home: `${data.fullName} | Portfolio`,
      resume: `Resume | ${data.fullName}`,
      biodata: `Bio-data | ${data.fullName}`,
      contact: `Contact | ${data.fullName}`,
    };
    document.title = pageTitles[activePage];
  }, [activePage, data.fullName]);

  const handleReset = () => {
    setData(DEFAULT_PORTFOLIO);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navbar
        activePage={activePage}
        brandName={data.shortName || data.fullName}
        onNavigate={setActivePage}
        onOpenEditor={() => setEditorOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && <HomePage data={data} onNavigate={setActivePage} />}
        {activePage === 'resume' && (
          <ResumePage data={data} onOpenEditor={() => setEditorOpen(true)} />
        )}
        {activePage === 'biodata' && (
          <BiodataPage data={data} onOpenEditor={() => setEditorOpen(true)} />
        )}
        {activePage === 'contact' && (
          <ContactPage data={data} onOpenEditor={() => setEditorOpen(true)} />
        )}
      </main>

      <footer className="no-print border-t border-[var(--color-line)] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:px-8">
          <p>&copy; 2026 {data.fullName}</p>
          <div className="flex items-center gap-5">
            {(['home', 'resume', 'biodata', 'contact'] as PageId[]).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => {
                  setActivePage(page);
                  window.scrollTo({top: 0, behavior: 'smooth'});
                }}
                className="cursor-pointer capitalize transition-colors hover:text-[var(--color-ink)]"
              >
                {page === 'biodata' ? 'Bio-data' : page}
              </button>
            ))}
          </div>
        </div>
      </footer>

      <ProfileEditor
        open={editorOpen}
        data={data}
        onClose={() => setEditorOpen(false)}
        onChange={setData}
        onReset={handleReset}
      />
    </div>
  );
}
