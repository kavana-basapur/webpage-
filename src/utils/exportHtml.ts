import {PortfolioData} from '../types/portfolio';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHref(raw: string, allowedProtocols: string[]): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed, 'https://example.com');
    if (allowedProtocols.includes(parsed.protocol)) {
      return escapeHtml(trimmed);
    }
  } catch {
    return '';
  }
  return '';
}

function safeImageSrc(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:image/')) {
    return escapeHtml(trimmed);
  }
  return '';
}

export function buildStaticPortfolioHtml(data: PortfolioData): string {
  const name = escapeHtml(data.fullName || 'Portfolio');
  const role = escapeHtml(data.role);
  const heroSummary = escapeHtml(data.heroSummary);
  const objective = escapeHtml(data.careerObjective);
  const emailHref = data.email.trim() ? `mailto:${encodeURIComponent(data.email.trim())}` : '';
  const phoneHref = data.phone.trim()
    ? `tel:${escapeHtml(data.phone.replace(/[^\d+]/g, ''))}`
    : '';
  const linkedinHref = safeHref(data.linkedinUrl, ['https:', 'http:']);
  const githubHref = safeHref(data.githubUrl, ['https:', 'http:']);
  const photoSrc = safeImageSrc(data.photoDataUrl);

  const eduRows = data.education
    .map(
      (item) => `
      <tr>
        <td>${escapeHtml(item.qualification)}</td>
        <td>${escapeHtml(item.institution)}</td>
        <td>${escapeHtml(item.board)}</td>
        <td class="num">${escapeHtml(item.year)}</td>
        <td class="num">${escapeHtml(item.result)}</td>
      </tr>`
    )
    .join('');

  const skillsText = data.skills.map((s) => escapeHtml(s)).join(' &nbsp;&middot;&nbsp; ');

  const projectsHtml = data.projects
    .map((proj) => {
      const link = safeHref(proj.link, ['https:', 'http:']);
      return `
      <div class="project">
        <h3>${escapeHtml(proj.title)}</h3>
        ${proj.tools ? `<p class="meta">${escapeHtml(proj.tools)}</p>` : ''}
        <p>${escapeHtml(proj.description)}</p>
        ${link ? `<p><a href="${link}" target="_blank" rel="noopener noreferrer">View project</a></p>` : ''}
      </div>`;
    })
    .join('');

  const contactBits = [
    data.email ? `<a href="${emailHref}">${escapeHtml(data.email)}</a>` : '',
    data.phone ? `<a href="${phoneHref}">${escapeHtml(data.phone)}</a>` : '',
    data.location ? escapeHtml(data.location) : '',
  ]
    .filter(Boolean)
    .join(' &middot; ');

  const biodataRows: Array<[string, string]> = [
    ['Full Name', data.fullName],
    ['Date of Birth', data.biodata.dateOfBirth],
    ['Gender', data.biodata.gender],
    ['Nationality', data.biodata.nationality],
    ['Languages Known', data.biodata.languages],
    ['Address', data.biodata.address],
    ['Email', data.email],
    ['Phone', data.phone],
  ].filter(([, val]) => val.trim().length > 0) as Array<[string, string]>;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} | Portfolio</title>
  <meta name="description" content="Personal portfolio, resume, bio-data, and contact page for ${name}." />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f5f7fb; color: #1e294d; line-height: 1.65; }
    header { background: #ffffff; border-bottom: 1px solid #dce2ee; position: sticky; top: 0; z-index: 10; }
    .nav-wrap { max-width: 1040px; margin: 0 auto; padding: 16px 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
    .brand { font-family: Georgia, serif; font-size: 20px; font-weight: 700; color: #1e294d; text-decoration: none; }
    nav a { color: #4a5670; text-decoration: none; font-size: 14px; font-weight: 600; margin-left: 20px; }
    nav a:hover { color: #c94444; }
    main { max-width: 960px; margin: 0 auto; padding: 48px 24px 72px; }
    section { background: #ffffff; border: 1px solid #dce2ee; border-radius: 16px; padding: 40px; margin-bottom: 28px; }
    .hero { text-align: center; padding: 64px 36px; }
    .avatar { width: 128px; height: 128px; border-radius: 50%; object-fit: cover; margin: 0 auto 20px; display: block; border: 3px solid #dce2ee; }
    h1 { font-family: Georgia, serif; font-size: clamp(28px, 4vw, 44px); line-height: 1.15; margin-bottom: 10px; color: #1e294d; }
    .role { color: #c94444; font-weight: 600; font-size: 15px; margin-bottom: 16px; }
    .lead { color: #4a5670; max-width: 620px; margin: 0 auto 24px; }
    .btn { display: inline-block; background: #1e294d; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 600; }
    .btn:hover { background: #c94444; }
    h2 { font-family: Georgia, serif; font-size: 24px; margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid #dce2ee; }
    h3 { font-family: Georgia, serif; font-size: 18px; margin-top: 20px; margin-bottom: 6px; }
    .meta { font-size: 13px; color: #64708a; margin-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px; }
    th, td { border-bottom: 1px solid #dce2ee; padding: 12px 10px; text-align: left; }
    th { font-size: 12px; color: #4a5670; font-weight: 600; background: #f5f7fb; }
    .num { font-variant-numeric: tabular-nums; }
    ul { padding-left: 20px; margin: 10px 0; }
    .project { padding: 12px 0; border-bottom: 1px solid #edf1f8; }
    .project:last-child { border-bottom: none; }
    a { color: #1e294d; }
    a:hover { color: #c94444; }
    footer { text-align: center; padding: 28px 24px; font-size: 13px; color: #64708a; border-top: 1px solid #dce2ee; background: #ffffff; }
    @media print { header, .btn { display: none; } section { border: none; padding: 0; margin-bottom: 24px; } body { background: #fff; } }
  </style>
</head>
<body>
  <header>
    <div class="nav-wrap">
      <a class="brand" href="#home">${name}</a>
      <nav>
        <a href="#home">Home</a>
        <a href="#resume">Resume</a>
        <a href="#biodata">Bio-data</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>
  </header>
  <main>
    <section id="home" class="hero">
      ${photoSrc ? `<img class="avatar" src="${photoSrc}" alt="${name}" />` : ''}
      <p class="role">${role}</p>
      <h1>${name}</h1>
      <p class="lead">${heroSummary}</p>
      <a class="btn" href="#resume">View Resume</a>
    </section>

    <section id="resume">
      <h2>Resume</h2>
      ${contactBits ? `<p class="meta">${contactBits}</p>` : ''}
      <h3>Career Objective</h3>
      <p>${objective}</p>

      <h3>Educational Qualifications</h3>
      <div style="overflow-x:auto;">
        <table>
          <thead><tr><th>Qualification</th><th>Institution</th><th>Board / University</th><th>Year</th><th>Result</th></tr></thead>
          <tbody>${eduRows}</tbody>
        </table>
      </div>

      <h3>Technical Skills</h3>
      <p>${skillsText}</p>

      <h3>Academic Projects</h3>
      ${projectsHtml}

      <h3>Strengths</h3>
      <ul>${data.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
    </section>

    <section id="biodata">
      <h2>Bio-data</h2>
      <table>
        <tbody>
          ${biodataRows.map(([k, v]) => `<tr><th scope="row" style="width:32%;">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join('')}
        </tbody>
      </table>
      <h3>Hobbies</h3>
      <ul>${data.biodata.hobbies.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
      <h3>Declaration</h3>
      <p>I declare that the information above is true to the best of my knowledge.</p>
      <p class="meta" style="margin-top:8px;">
        ${data.declarationPlace ? `Place: ${escapeHtml(data.declarationPlace)} &middot; ` : ''}Date: ${escapeHtml(data.declarationDate)} &middot; Signature: ${name}
      </p>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      ${data.email ? `<p><strong>Email:</strong> <a href="${emailHref}">${escapeHtml(data.email)}</a></p>` : ''}
      ${data.phone ? `<p><strong>Phone:</strong> <a href="${phoneHref}">${escapeHtml(data.phone)}</a></p>` : ''}
      ${data.location ? `<p><strong>Location:</strong> ${escapeHtml(data.location)}</p>` : ''}
      ${linkedinHref ? `<p><strong>LinkedIn:</strong> <a href="${linkedinHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.linkedinLabel || data.linkedinUrl)}</a></p>` : ''}
      ${githubHref ? `<p><strong>GitHub:</strong> <a href="${githubHref}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.githubLabel || data.githubUrl)}</a></p>` : ''}
      ${!data.email && !data.phone && !data.location && !linkedinHref && !githubHref ? '<p class="meta">Add contact details inside the editor before publishing.</p>' : ''}
    </section>
  </main>
  <footer>&copy; 2026 ${name}</footer>
</body>
</html>`;
}
