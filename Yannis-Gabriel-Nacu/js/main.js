/* =========================================================
   MAIN SITE SCRIPT
   You usually will not need to edit this file.
   Edit js/content.js instead.
   ========================================================= */

(function () {
  const data = window.PORTFOLIO_CONTENT;
  if (!data) return;

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const escapeHtml = (str = "") =>
    str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  // ---------- Inject metadata ----------
  document.title = data.site.title;
  $('meta[name="description"]')?.setAttribute("content", data.site.description);
  $('meta[name="theme-color"]')?.setAttribute("content", data.site.themeColor);

  // ---------- Fill simple text ----------
  $("#brandName").textContent = data.profile.fullName.toUpperCase();
  $("#footerName").textContent = data.profile.fullName.toUpperCase();
  $("#heroFirst").textContent = data.profile.firstName.toUpperCase();
  $("#heroMiddle").textContent = data.profile.middleName.toUpperCase();
  $("#heroLast").textContent = data.profile.lastName.toUpperCase();
  $("#heroIntro").textContent = data.profile.shortIntro;
  $("#contactHeading").textContent = data.contact.heading;
  $("#contactSub").textContent = data.contact.subheading;
  $("#aboutHeadingName").textContent = data.profile.firstName;
  $("#year").textContent = new Date().getFullYear();
  $("#footerLocation").textContent = `Based in ${data.profile.location}.`;

  // ---------- Hero tags ----------
  $("#heroTags").innerHTML = data.profile.heroTags
    .map((tag) => `<span class="pill">${escapeHtml(tag)}</span>`)
    .join("");

  // ---------- About ----------
  $("#aboutParagraphs").innerHTML = data.profile.aboutParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
  $("#aboutFacts").innerHTML = data.profile.facts
    .map((fact) => `<span>${escapeHtml(fact)}</span>`)
    .join("");

  // ---------- Images ----------
  if (data.profile.heroImage) {
    $("#heroImage").src = data.profile.heroImage;
    $("#heroImage").alt = `${data.profile.fullName} portrait`;
  }
  if (data.profile.aboutImage) {
    $("#aboutImage").src = data.profile.aboutImage;
    $("#aboutImage").alt = `${data.profile.fullName} portrait`;
  }

  // ---------- What I care about ----------
  $("#careGrid").innerHTML = data.careAbout.map((item, index) => `
    <article class="care-card reveal">
      <span class="care-num">${escapeHtml(item.number)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
      <span class="care-bg">${escapeHtml(item.symbol)}</span>
    </article>
  `).join("");

  // ---------- Experience ----------
  $("#timeline").innerHTML = data.experiences.map((item) => `
    <article class="entry reveal">
      <div class="entry-card">
        <div class="meta">${escapeHtml(item.meta)}</div>
        <h3>${escapeHtml(item.role)}</h3>
        <h4>${escapeHtml(item.organisation)}</h4>
        <p>${escapeHtml(item.text)}</p>
      </div>
      <div class="year">${escapeHtml(item.year)}</div>
    </article>
  `).join("");

  // ---------- Work ----------
  $("#workGrid").innerHTML = data.work.map((item, i) => {
    const hasPhoto = item.image ? "has-photo" : "";
    const overlayClass = item.overlay ? item.overlay : "";
    const img = item.image
      ? `<img class="photo-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt || item.title)}">`
      : "";
    const tags = (item.tags || []).map(tag => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
    return `
      <article class="project reveal">
        <div class="project-media ${hasPhoto} ${overlayClass}" ${i === 1 ? 'id="designWorkImage"' : ""} ${i === 2 ? 'id="munPhoto"' : ""}>
          ${img}
          <div class="tape"></div>
          <div class="media-caption">${item.caption || ""}</div>
        </div>
        <div class="project-copy">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          ${tags}
        </div>
      </article>
    `;
  }).join("");

  // ---------- Awards ----------
  $("#awardsGrid").innerHTML = data.awards.map((item) => `
    <article class="clip reveal">
      <span class="award-seal">${escapeHtml(item.seal || "★")}</span>
      <div class="date">${escapeHtml(item.date)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.text)}</p>
    </article>
  `).join("");

  // ---------- Skills ----------
  $("#skillsGrid").innerHTML = data.skills.map((group) => `
    <div class="skill-block reveal">
      <h3>${escapeHtml(group.title)}</h3>
      <div class="chips">
        ${(group.items || []).map(item => `<span>${escapeHtml(item)}</span>`).join("")}
      </div>
    </div>
  `).join("");

  // ---------- Curiosities ----------
  $("#notesGrid").innerHTML = data.curiosities.map((note) => `
    <div class="note reveal">${escapeHtml(note)}</div>
  `).join("");

  // ---------- Contact buttons ----------
  $("#contactKicker").textContent = data.contact.kicker;
  $("#contactButtons").innerHTML = data.contact.buttons.map((btn) => `
    <a class="btn" href="${escapeHtml(btn.href)}" ${btn.newTab ? 'target="_blank" rel="noopener"' : ''}>${escapeHtml(btn.label)}</a>
  `).join("");

  // ---------- Mobile menu ----------
  const menuBtn = $('.menu-btn');
  const nav = $('nav');
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  // ---------- Animations ----------
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    const attachObserver = () => $$('.reveal').forEach(el => observer.observe(el));
    attachObserver();

    const heroVisual = $('.hero-visual');
    const portrait = $('.portrait-frame');
    window.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 900 || !heroVisual || !portrait) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      portrait.style.transform = `translate(${x}px, ${y}px) rotate(3.5deg)`;
    }, { passive: true });
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }
})();
