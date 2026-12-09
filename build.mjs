import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { copy, experience, fieldFootage, news, research, site, works } from './content.mjs';
import { exploration } from './exploration.mjs';

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const sectionIds = ['home', 'research', 'publications', 'admissions', 'about', 'news'];
const assetFiles = ['style.css', 'geology.js', 'main.js'];
const assetUrls = Object.fromEntries(await Promise.all(assetFiles.map(async filename => {
  const contents = await readFile(new URL(filename, import.meta.url), 'utf8');
  const version = createHash('sha256').update(contents.replaceAll('\r\n', '\n')).digest('hex').slice(0, 10);
  return [filename, `${filename}?v=${version}`];
})));

function urlFor(work) {
  return work.url ?? `https://doi.org/${work.doi}`;
}

function citationFor(work) {
  const authors = work.sourceLang ? work.authorsZh ?? work.authors : work.authors;
  const title = work[work.sourceLang ? 'zh' : 'en'];
  const source = [work.journalZh && work.sourceLang ? work.journalZh : work.journal, work.volume].filter(Boolean).join(', ');
  return `${authors} (${work.year}). ${title}. ${source}. ${urlFor(work)}`;
}

function workRow(work, lang, t) {
  const book = work.topics.includes('teaching');
  const authors = lang === 'zh' ? work.authorsZh ?? work.authors : work.authors;
  const journal = lang === 'zh' ? work.journalZh ?? work.journal : work.journal;
  const search = [work.zh, work.en, work.authors, work.authorsZh, '周翔 Xiang Zhou', work.journal, work.journalZh, work.doi, work.year, ...work.topics.map(topic => t.topics[topic])].filter(Boolean).join(' ');
  return `
    <li id="work-${work.id}" class="publication" data-topics="${work.topics.join(' ')}" data-search="${escape(search)}">
      <div class="publication-year"><time datetime="${work.year}">${work.year}</time><span>${book ? t.book : t.paper}</span></div>
      <div class="publication-body">
        <h3><a href="${escape(urlFor(work))}">${escape(work[lang])}</a></h3>
        <p class="citation-meta">${escape(authors)}</p>
        <p class="journal">${escape(journal)}${work.volume ? ` <span>· ${escape(work.volume)}</span>` : ''}</p>
      </div>
      <div class="publication-actions">
        <a class="text-link" href="${escape(urlFor(work))}">${book ? t.bookLink : t.article}</a>
        <button type="button" class="plain-button" data-copy="${escape(citationFor(work))}" hidden>${t.cite}</button>
      </div>
    </li>`;
}

function researchPanel(item, lang, t) {
  const [name, description] = item[lang];
  const work = works.find(entry => entry.id === item.work);
  const journal = lang === 'zh' ? work.journalZh ?? work.journal : work.journal;
  const { question, legend, steps, exercise, choices } = exploration[item.id][lang];
  return `
    <div class="research-panel" id="panel-${item.id}" data-panel="${item.id}">
      <div class="research-panel-head">
        <h3>${name}</h3><p>${description}</p>
      </div>
      <div class="research-question">
        <h4>${question}</h4>
        <p class="field-hint" hidden>${t.researchHint}</p>
      </div>
      <div class="research-exploration">
        <figure class="geology-figure" data-geology="${item.id}" hidden>
          <button type="button" class="diagram-trigger" aria-haspopup="dialog"
            aria-controls="geology-dialog" aria-label="${escape(`${t.exploreDiagram} · ${name}`)}">
            <canvas width="960" height="490" aria-hidden="true"></canvas>
            <span class="diagram-trigger-label">${t.exploreDiagram}<span class="diagram-expand" aria-hidden="true"></span></span>
          </button>
          <figcaption>
            <div class="diagram-caption"><strong class="diagram-observation">${steps[0][0]}</strong><span>${t.diagramLabel}</span></div>
            <ul class="diagram-legend">${legend.map(label => `<li>${label}</li>`).join('')}</ul>
          </figcaption>
        </figure>
        <div class="field-notes">
          <ol>
            ${steps.map(([label, detail, cue]) => `<li class="field-step">
              <h5 class="field-step-title">${label}</h5><button type="button" aria-pressed="false" hidden>${label}</button>
              <p class="field-cue" hidden>${cue}</p><p class="field-detail">${detail}</p>
            </li>`).join('')}
          </ol>
        </div>
      </div>
      <div class="research-panel-end">
        <div class="research-exercise">
          <h4>${exercise}</h4>
          ${choices.map(([choice, feedback]) => `<details name="exercise-${item.id}"><summary>${choice}</summary><p>${feedback}</p></details>`).join('')}
        </div>
        <div class="related">
          <h4>${t.related}</h4><a class="related-title" href="#work-${work.id}">${escape(work[lang])}</a>
          <p class="related-meta">${escape(journal)} · ${work.year}</p>
          <a class="text-link" href="${escape(urlFor(work))}">${t.article}</a>
        </div>
      </div>
    </div>`;
}

function page(lang) {
  const t = copy[lang];
  const chinese = lang === 'zh';
  const locale = chinese ? 'zh-CN' : 'en';
  const root = chinese ? './' : '../';
  const switchHref = chinese ? './en/index.html' : '../index.html';
  const alternate = chinese ? 'en' : 'zh-CN';
  const title = chinese ? '周翔｜中国地质大学（武汉）' : 'Xiang Zhou | China University of Geosciences (Wuhan)';
  const pageUrl = chinese ? site.url : `${site.url}en/`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(t.emailSubject)}&body=${encodeURIComponent(t.emailBody)}`;
  const publicationList = works.map(work => workRow(work, lang, t)).join('');
  const latestNews = [...news].sort((a, b) => b.date.localeCompare(a.date));
  const recentYears = [...new Set(latestNews.map(item => item.date.slice(0, 4)))].filter(year => year >= '2023');

  const structured = {
    '@context': 'https://schema.org', '@type': 'Person', name: t.name, alternateName: t.otherName,
    url: pageUrl, image: `${site.url}assets/xiang-zhou.webp`, worksFor: { '@type': 'CollegeOrUniversity', name: t.university },
    jobTitle: chinese ? '副研究员' : 'Associate Researcher', sameAs: [site.profile, site.scholar, site.orcid],
  };

  return `<!doctype html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111f26">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(t.description)}">
  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="zh-CN" href="${site.url}">
  <link rel="alternate" hreflang="en" href="${site.url}en/">
  <link rel="alternate" hreflang="x-default" href="${site.url}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(t.description)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="${site.url}assets/himalaya.webp">
  <link rel="icon" href="${root}assets/icon.png" type="image/png">
  <link rel="stylesheet" href="${root}${assetUrls['style.css']}">
  <script type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>
  <script src="${root}${assetUrls['geology.js']}" defer></script>
  <script src="${root}${assetUrls['main.js']}" defer></script>
</head>
<body data-copied="${t.copied}" data-copy-fallback="${t.copyFallback}" data-count-singular="${t.result(1)}" data-count-plural="${t.result(0)}">
  <a class="skip" href="#main">${t.skip}</a>
  <header class="site-header">
    <div class="frame header-inner">
      <a class="brand" href="#home" aria-label="${t.homeLabel}">
        <span class="brand-sign" aria-hidden="true">周</span>
        <span class="brand-text"><span>${t.name}</span><span lang="${alternate}">${t.otherName}</span></span>
      </a>
      <nav id="site-nav" aria-label="${t.navLabel}">
        ${sectionIds.map((id, index) => `<a href="#${id}"${index === 0 ? ' aria-current="location"' : ''}>${t.nav[index]}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <a class="language" href="${switchHref}" hreflang="${alternate}" lang="${alternate}" aria-label="${t.switchLabel}">${t.switchLanguage}</a>
        <button id="menu" class="menu" type="button" aria-controls="site-nav" aria-expanded="false" hidden><span class="menu-mark" aria-hidden="true"></span>${t.menu}</button>
      </div>
    </div>
  </header>

  <main id="main">
    <section id="home" class="hero" aria-labelledby="home-heading">
      <img class="hero-photo" src="${root}assets/himalaya.webp" width="1440" height="960" fetchpriority="high" alt="">
      <div class="frame hero-inner">
        <div class="hero-content">
          <p class="eyebrow">${t.university}<span aria-hidden="true"> / </span><span>${t.school}</span></p>
          <h1 id="home-heading">${t.name}</h1>
          <p class="hero-name" lang="${alternate}">${t.otherName}</p>
          <p class="hero-role">${t.role}</p>
          <p class="hero-description">${t.hero}</p>
          <div class="hero-actions"><a class="button button-warm" href="#admissions">${t.admissionsLink}</a><a class="button button-outline" href="#research">${t.researchLink}</a></div>
        </div>
        <a class="photo-caption" href="#image-credit">${t.photoCaption}</a>
      </div>
    </section>

    <section id="research" class="section" aria-labelledby="research-heading">
      <div class="frame">
        <header class="section-head">
          <h2 id="research-heading">${t.researchTitle}</h2>
          <p>${t.researchIntro}</p>
        </header>
        <div class="research-switcher">
          <div class="research-tabs" data-tabs hidden aria-labelledby="research-heading">
            ${research.map(item => `<button type="button" id="tab-${item.id}" data-research="${item.id}">${item[lang][0]}</button>`).join('')}
          </div>
          ${research.map(item => researchPanel(item, lang, t)).join('').trimStart()}
        </div>
      </div>
    </section>

    <section id="field-footage" class="section footage-section" aria-labelledby="footage-heading">
      <div class="frame">
        <header class="section-head"><h2 id="footage-heading">${t.footageTitle}</h2></header>
        <div class="footage-grid">
          ${fieldFootage.map(({ file, seconds, [lang]: name }) => `<article class="footage-card">
            <a class="footage-preview" href="${root}assets/videos/${file}-stabilized.mp4" data-footage="${escape(name)}" aria-label="${escape(t.playFootage(name, seconds))}">
              <img src="${root}assets/videos/${file}.webp" width="960" height="540" alt="" loading="lazy" decoding="async">
              <span class="footage-play" aria-hidden="true"></span><span class="footage-time" aria-hidden="true">0:${seconds}</span>
            </a>
            <h3>${escape(name)}</h3>
          </article>`).join('\n          ')}
        </div>
      </div>
    </section>

    <section id="publications" class="section section-white" aria-labelledby="publications-heading">
      <div class="frame">
        <header class="section-head split-head">
          <div><h2 id="publications-heading">${t.worksTitle}</h2><p>${t.worksIntro}</p></div>
          <a class="text-link" href="${escape(site.scholar)}&amp;hl=${locale}">${t.scholarLink}</a>
        </header>
        <div class="publication-controls" hidden>
          <div class="topic-buttons" role="group" aria-label="${t.worksTitle}">
            ${Object.entries(t.topics).map(([key, label]) => `<button type="button" class="chip" data-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('')}
          </div>
          <label class="publication-search">
            <span class="sr-only">${t.search}</span>
            <input id="publication-search" type="search" placeholder="${t.searchPlaceholder}" autocomplete="off">
          </label>
        </div>
        <p class="result-count" aria-live="polite">${t.result(works.length)}</p>
        <ul id="publication-list" class="publications">${publicationList}</ul>
        <p class="empty-works" hidden>${t.none}</p>
      </div>
    </section>

    <section id="admissions" class="section admissions-section" aria-labelledby="admissions-heading">
      <div class="frame admissions-grid">
        <div>
          <h2 id="admissions-heading">${t.admissionsTitle}</h2>
          <p class="admissions-intro">${t.admissionsIntro}</p>
          <p class="email-line"><a href="mailto:${site.email}">${site.email}</a><button type="button" class="plain-button" data-copy="${site.email}" hidden>${t.copyEmail}</button></p>
          <div class="admissions-actions"><a class="button button-warm" href="${escape(mailto)}">${t.emailLink}</a><a class="text-link" href="${site.admissions}">${t.officialAdmissions}</a></div>
        </div>
        <div class="faq">
          <h3>${t.faqTitle}</h3>
          ${t.faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}
        </div>
      </div>
    </section>

    <section id="about" class="section" aria-labelledby="about-heading">
      <div class="frame about-grid">
        <div class="about-intro">
          <img src="${root}assets/xiang-zhou.webp" width="414" height="520" alt="${t.portraitAlt}" loading="lazy" decoding="async">
          <div><h2 id="about-heading">${t.aboutTitle}</h2><p>${t.about}</p>
          <div class="profile-links"><a class="text-link" href="${site.profile}">${t.profileLink}</a><a class="text-link" href="${site.orcid}">ORCID</a></div></div>
        </div>
        <div class="experience">
          <h3>${t.experienceTitle}</h3>
          <ol>${experience.map(({ [lang]: [date, school, detail] }) => `<li><span class="experience-date">${date}</span><div><strong>${school}</strong><span>${detail}</span></div></li>`).join('')}</ol>
        </div>
      </div>
    </section>

    <section id="news" class="section section-white" aria-labelledby="news-heading">
      <div class="frame">
        <header class="section-head"><h2 id="news-heading">${t.newsTitle}</h2><p>${t.newsIntro}</p></header>
        <div class="news-filters topic-buttons" role="group" aria-label="${t.newsFilter}" hidden>
          <button type="button" class="chip" data-year="all" aria-pressed="true">${t.allNews}</button>
          ${recentYears.map(year => `<button type="button" class="chip" data-year="${year}" aria-pressed="false">${year}</button>`).join('')}
          <button type="button" class="chip" data-year="archive" aria-pressed="false">${t.earlierNews}</button>
        </div>
        <p class="sr-only" id="news-status" role="status" data-caption="${t.newsTitle}"></p>
        <ul class="news-list">
          ${latestNews.map(({ date, url, [lang]: [label, heading, description] }) => `<li data-news-year="${date.slice(0, 4)}"><p class="news-meta"><time datetime="${date}">${date}</time><span>${label}</span></p><h3><a href="${escape(url)}">${heading}</a></h3><p>${description}</p><a class="text-link" href="${escape(url)}" aria-label="${escape(`${t.readSource} · ${heading}`)}">${t.readSource}</a></li>`).join('')}
        </ul>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="frame">
      <div class="footer-main"><div><strong>${t.name}</strong><p>${t.university} · ${t.location}</p></div><a class="button button-outline" href="#home">${t.footerHome}</a></div>
      <p id="image-credit" class="image-credit">${t.imageSource} <a href="${site.imageCredit.source}">${site.imageCredit.author}</a> · <a href="${site.imageCredit.rights}">${t.photoRights}</a></p>
    </div>
  </footer>
  <a class="back-home" href="#home" hidden>${t.footerHome}</a>
  <dialog id="geology-dialog" class="geology-dialog" aria-labelledby="geology-dialog-title">
    <header class="dialog-header">
      <h2 id="geology-dialog-title">${t.exploreDiagram}</h2>
      <form method="dialog"><button type="submit" class="plain-button diagram-close">${t.close}</button></form>
    </header>
    <figure class="diagram-dialog-figure">
      <canvas width="960" height="490" aria-hidden="true"></canvas>
      <figcaption>
        <span>${t.diagramLabel}</span><ul class="diagram-legend"></ul>
      </figcaption>
    </figure>
    <div class="diagram-options" role="group" aria-label="${t.diagramOptions}"></div>
    <div class="diagram-feedback" aria-live="polite" aria-atomic="true">
      <p class="diagram-cue"><strong>${t.diagramCue}</strong><span></span></p>
      <p class="diagram-detail"></p>
    </div>
  </dialog>
  <dialog id="footage-dialog" class="footage-dialog" aria-labelledby="footage-dialog-title">
    <header class="dialog-header">
      <h2 id="footage-dialog-title">${t.footageTitle}</h2>
      <form method="dialog"><button type="submit" class="plain-button">${t.close}</button></form>
    </header>
    <video controls playsinline muted preload="none" aria-labelledby="footage-dialog-title"></video>
  </dialog>
  <dialog id="copy-dialog" aria-labelledby="copy-title">
    <form method="dialog">
      <h2 id="copy-title">${t.copyFallback}</h2>
      <textarea id="copy-value" rows="5" readonly aria-labelledby="copy-title"></textarea>
      <button class="button button-dark" type="submit">${t.close}</button>
    </form>
  </dialog>
  <p class="sr-only" id="copy-status" role="status"></p>
</body>
</html>
`;
}

await mkdir(new URL('./en/', import.meta.url), { recursive: true });
await Promise.all([
  writeFile(new URL('./index.html', import.meta.url), page('zh')),
  writeFile(new URL('./en/index.html', import.meta.url), page('en')),
]);
