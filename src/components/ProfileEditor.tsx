import {Download, Plus, RotateCcw, Trash2, Upload, X} from 'lucide-react';
import {ChangeEvent, useEffect, useState} from 'react';
import {PortfolioData} from '../types/portfolio';
import {buildStaticPortfolioHtml} from '../utils/exportHtml';

interface ProfileEditorProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
  onChange: (next: PortfolioData) => void;
  onReset: () => void;
}

type EditorTab = 'profile' | 'resume' | 'biodata';

export function ProfileEditor({open, data, onClose, onChange, onReset}: ProfileEditorProps) {
  const [tab, setTab] = useState<EditorTab>('profile');
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof PortfolioData>(key: K, value: PortfolioData[K]) => {
    onChange({...data, [key]: value});
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a JPG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Please choose an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField('photoDataUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportHtml = () => {
    const html = buildStaticPortfolioHtml(data);
    const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const slug = (data.fullName || 'portfolio').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.download = `${slug}-portfolio.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Edit profile"
    >
      <div
        className="absolute inset-0 bg-[#1e294d]/35 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-[520px] flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-line)] px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              Edit Profile
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-[var(--color-line)] bg-[var(--color-canvas)] px-6 py-2">
          {(
            [
              {id: 'profile', label: 'Home & Contact'},
              {id: 'resume', label: 'Resume'},
              {id: 'biodata', label: 'Bio-data'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-white text-[var(--color-ink)] shadow-sm'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6 text-sm">
          {tab === 'profile' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={data.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Header Short Name
                </label>
                <input
                  type="text"
                  value={data.shortName}
                  onChange={(e) => updateField('shortName', e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Role / Headline
                </label>
                <input
                  type="text"
                  value={data.role}
                  onChange={(e) => updateField('role', e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Homepage Intro
                </label>
                <textarea
                  rows={3}
                  value={data.heroSummary}
                  onChange={(e) => updateField('heroSummary', e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-2 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Profile Photo (optional)
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-line)] bg-white px-3 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{data.photoDataUrl ? 'Replace Photo' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>
                  {data.photoDataUrl && (
                    <button
                      type="button"
                      onClick={() => updateField('photoDataUrl', '')}
                      className="cursor-pointer text-xs font-semibold text-[var(--color-accent)] hover:underline"
                    >
                      Remove Photo
                    </button>
                  )}
                </div>
                {uploadError && (
                  <p className="mt-1.5 text-xs text-[var(--color-accent)]">{uploadError}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] pt-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.email}
                    placeholder="name@example.com"
                    onChange={(e) => updateField('email', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={data.phone}
                    placeholder="+91 XXXXX XXXXX"
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Location
                </label>
                <input
                  type="text"
                  value={data.location}
                  placeholder="City, State"
                  onChange={(e) => updateField('location', e.target.value)}
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={data.linkedinUrl}
                    placeholder="https://linkedin.com/in/..."
                    onChange={(e) => updateField('linkedinUrl', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={data.githubUrl}
                    placeholder="https://github.com/..."
                    onChange={(e) => updateField('githubUrl', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {tab === 'resume' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Career Objective
                </label>
                <textarea
                  rows={4}
                  value={data.careerObjective}
                  onChange={(e) => updateField('careerObjective', e.target.value)}
                  className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-2 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Technical Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={data.skills.join(', ')}
                  onChange={(e) =>
                    updateField(
                      'skills',
                      e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="border-t border-[var(--color-line)] pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--color-ink)]">Education</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('education', [
                        ...data.education,
                        {
                          id: `edu-${Date.now()}`,
                          qualification: '',
                          institution: '',
                          board: '',
                          year: '',
                          result: '',
                        },
                      ])
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Row</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {data.education.map((edu, index) => (
                    <div
                      key={edu.id}
                      className="space-y-2.5 border-b border-[var(--color-line)] pb-4 last:border-b-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={edu.qualification}
                          placeholder="Qualification"
                          onChange={(e) => {
                            const next = [...data.education];
                            next[index] = {...edu, qualification: e.target.value};
                            updateField('education', next);
                          }}
                          className="h-9 flex-1 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                        />
                        {data.education.length > 1 && (
                          <button
                            type="button"
                            aria-label="Remove education row"
                            onClick={() =>
                              updateField(
                                'education',
                                data.education.filter((item) => item.id !== edu.id)
                              )
                            }
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-accent)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={edu.institution}
                        placeholder="Institution / College"
                        onChange={(e) => {
                          const next = [...data.education];
                          next[index] = {...edu, institution: e.target.value};
                          updateField('education', next);
                        }}
                        className="h-9 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={edu.board}
                          placeholder="Board / Univ."
                          onChange={(e) => {
                            const next = [...data.education];
                            next[index] = {...edu, board: e.target.value};
                            updateField('education', next);
                          }}
                          className="col-span-3 h-9 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none sm:col-span-1"
                        />
                        <input
                          type="text"
                          value={edu.year}
                          placeholder="Year"
                          onChange={(e) => {
                            const next = [...data.education];
                            next[index] = {...edu, year: e.target.value};
                            updateField('education', next);
                          }}
                          className="h-9 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                        />
                        <input
                          type="text"
                          value={edu.result}
                          placeholder="Result"
                          onChange={(e) => {
                            const next = [...data.education];
                            next[index] = {...edu, result: e.target.value};
                            updateField('education', next);
                          }}
                          className="h-9 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--color-line)] pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--color-ink)]">Projects</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateField('projects', [
                        ...data.projects,
                        {
                          id: `proj-${Date.now()}`,
                          title: '',
                          tools: '',
                          description: '',
                          link: '',
                        },
                      ])
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Project</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {data.projects.map((proj, index) => (
                    <div
                      key={proj.id}
                      className="space-y-2 border-b border-[var(--color-line)] pb-4 last:border-b-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={proj.title}
                          placeholder="Project title"
                          onChange={(e) => {
                            const next = [...data.projects];
                            next[index] = {...proj, title: e.target.value};
                            updateField('projects', next);
                          }}
                          className="h-9 flex-1 rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                        />
                        {data.projects.length > 1 && (
                          <button
                            type="button"
                            aria-label="Remove project"
                            onClick={() =>
                              updateField(
                                'projects',
                                data.projects.filter((item) => item.id !== proj.id)
                              )
                            }
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-accent)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={proj.tools}
                        placeholder="Tools used (e.g. Python · MySQL)"
                        onChange={(e) => {
                          const next = [...data.projects];
                          next[index] = {...proj, tools: e.target.value};
                          updateField('projects', next);
                        }}
                        className="h-9 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={proj.description}
                        placeholder="Short description and outcome"
                        onChange={(e) => {
                          const next = [...data.projects];
                          next[index] = {...proj, description: e.target.value};
                          updateField('projects', next);
                        }}
                        className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 py-2 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                      />
                      <input
                        type="url"
                        value={proj.link}
                        placeholder="Project link (optional)"
                        onChange={(e) => {
                          const next = [...data.projects];
                          next[index] = {...proj, link: e.target.value};
                          updateField('projects', next);
                        }}
                        className="h-9 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-2.5 text-xs focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Strengths (comma separated)
                </label>
                <input
                  type="text"
                  value={data.strengths.join(', ')}
                  onChange={(e) =>
                    updateField(
                      'strengths',
                      e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean)
                    )
                  }
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>
            </>
          )}

          {tab === 'biodata' && (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Date of Birth
                  </label>
                  <input
                    type="text"
                    placeholder="DD/MM/YYYY"
                    value={data.biodata.dateOfBirth}
                    onChange={(e) =>
                      updateField('biodata', {...data.biodata, dateOfBirth: e.target.value})
                    }
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Gender
                  </label>
                  <input
                    type="text"
                    value={data.biodata.gender}
                    onChange={(e) =>
                      updateField('biodata', {...data.biodata, gender: e.target.value})
                    }
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Nationality
                  </label>
                  <input
                    type="text"
                    value={data.biodata.nationality}
                    onChange={(e) =>
                      updateField('biodata', {...data.biodata, nationality: e.target.value})
                    }
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Languages Known
                  </label>
                  <input
                    type="text"
                    value={data.biodata.languages}
                    onChange={(e) =>
                      updateField('biodata', {...data.biodata, languages: e.target.value})
                    }
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Address
                </label>
                <textarea
                  rows={2}
                  value={data.biodata.address}
                  onChange={(e) =>
                    updateField('biodata', {...data.biodata, address: e.target.value})
                  }
                  className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 py-2 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                  Hobbies (comma separated)
                </label>
                <input
                  type="text"
                  value={data.biodata.hobbies.join(', ')}
                  onChange={(e) =>
                    updateField('biodata', {
                      ...data.biodata,
                      hobbies: e.target.value
                        .split(',')
                        .map((h) => h.trim())
                        .filter(Boolean),
                    })
                  }
                  className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Declaration Place
                  </label>
                  <input
                    type="text"
                    value={data.declarationPlace}
                    onChange={(e) => updateField('declarationPlace', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--color-ink)]">
                    Declaration Date
                  </label>
                  <input
                    type="text"
                    value={data.declarationDate}
                    onChange={(e) => updateField('declarationDate', e.target.value)}
                    className="h-10 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3 text-sm focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] bg-[var(--color-canvas)] px-6 py-4">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-accent)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportHtml}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-line)] bg-white px-3.5 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export HTML</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 cursor-pointer items-center whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent)]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
