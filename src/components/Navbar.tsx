import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {PageId} from '../types/portfolio';

interface NavbarProps {
  activePage: PageId;
  brandName: string;
  onNavigate: (page: PageId) => void;
  onOpenEditor: () => void;
}

const NAV_ITEMS: Array<{id: PageId; label: string}> = [
  {id: 'home', label: 'Home'},
  {id: 'resume', label: 'Resume'},
  {id: 'biodata', label: 'Bio-data'},
  {id: 'contact', label: 'Contact'},
];

export function Navbar({activePage, brandName, onNavigate, onOpenEditor}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--color-line)] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display max-w-[230px] cursor-pointer truncate whitespace-nowrap shrink-0 text-left text-lg font-semibold tracking-tight text-[var(--color-ink)] transition-colors duration-150 hover:text-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink)] sm:max-w-[300px]"
        >
          {brandName}
        </button>

        {/* Zone 2: Clean single-line text nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink)] ${
                  isActive
                    ? 'text-[var(--color-ink)]'
                    : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[var(--color-accent)] transition-transform duration-200 ease-out ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenEditor}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-lg bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] md:inline-flex"
          >
            Edit Profile
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-2 focus-visible:outline-[var(--color-ink)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[var(--color-line)] bg-white px-5 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex h-11 w-full cursor-pointer items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-surface-muted)] text-[var(--color-ink)]'
                      : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[var(--color-accent)]">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEditor();
              }}
              className="mt-2 h-11 w-full cursor-pointer rounded-lg bg-[var(--color-ink)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent)]"
            >
              Edit Profile
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
