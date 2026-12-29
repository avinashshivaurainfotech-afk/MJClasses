const seed = {
  courses: [
    ['Classes 1–12 SSC', 'School Education'],
    ['Classes 1–12 CBSE', 'School Education'],
    ['Commerce', 'Commerce'],
    ['Science', 'Science'],
    ['11th Commerce', 'Junior College'],
    ['12th Science', 'Junior College'],
    ['12th Commerce', 'Junior College'],
  ].map((x, i) => ({
    name: x[0],
    category: x[1],
    description: [
      'School subject support for SSC learners in Classes 1-12.',
      'School subject support for CBSE learners in Classes 1-12.',
      'Build practical business knowledge and confidence for your next step.',
      'Science subject support. Ask about subjects and current batches.',
      'Junior college Commerce support. Ask about subjects and current batches.',
      'Junior college Science support. Ask about subjects and current batches.',
      'Junior college Commerce support. Ask about subjects and current batches.',
    ][i],
    icon: ['01', '02', '₹', '∑', '₹', '⚗', '₹'][i],
  })),
  faculty: [],
  students: [
    {
      name: 'Demo Student A',
      parent: 'Demo Parent',
      mobile: '9000000001',
      class: 'Class 10',
      board: 'SSC',
      course: 'Classes 1–12 SSC',
      status: 'New',
    },
    {
      name: 'Demo Student B',
      parent: 'Demo Parent',
      mobile: '9000000002',
      class: '11th',
      board: 'Junior College',
      course: '11th Science',
      status: 'Contacted',
    },
  ],
  results: [],
  testimonials: [],
  gallery: [],
  enquiries: [],
  announcements: [],
  content: [
    {
      name: 'Homepage hero',
      heading: 'Build a strong foundation for a brighter future.',
      status: 'Published',
    },
  ],
};
let db;
try {
  db = { ...seed, ...(JSON.parse(localStorage.getItem('mjclasses-data')) || {}) };
} catch {
  db = seed;
}
for (const key of Object.keys(seed)) {
  if (!Array.isArray(db[key])) db[key] = seed[key];
}
db.courses = db.courses.map((course) =>
  String(course.name || '').trim().toLowerCase() === 'english reading'
    ? {
        ...course,
        name: 'Commerce',
        category: 'Commerce',
        description: 'Build practical business knowledge and confidence for your next step.',
        icon: '₹',
      }
    : course,
);
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
db.courses = db.courses.map((course) =>
  String(course.name || '').trim().toLowerCase() === 'commerce'
    ? {
        ...course,
        category: 'Commerce',
        description: 'Build practical business knowledge and confidence for your next step.',
      }
    : course,
);
db.courses = db.courses.map((course) =>
  String(course.name || '').trim().toLowerCase() === '11th science'
    ? {
        ...course,
        name: 'Science',
        category: 'Science',
        description: 'Science subject support. Ask about subjects and current batches.',
      }
    : course,
);
db.courses = db.courses.map((course) => {
  const name = String(course.name || '').trim().toLowerCase().replace(/[–—]/g, '-');
  if (name === 'classes 1-10 ssc') {
    return {
      ...course,
      name: 'Classes 1–12 SSC',
      description: 'School subject support for SSC learners in Classes 1-12.',
    };
  }
  if (name === 'classes 1-10 cbse') {
    return {
      ...course,
      name: 'Classes 1–12 CBSE',
      description: 'School subject support for CBSE learners in Classes 1-12.',
    };
  }
  return course;
});
function route() {
  if (location.pathname.startsWith('/admin')) {
    location.replace('/');
    return;
  }
  let id = (location.hash || '#home').slice(1);
  if (id === 'admin' || id === 'admin-login') {
    location.hash = 'home';
    return;
  }
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('#nav a[href^="#"]').forEach((link) => {
    if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const nav = document.querySelector('#nav');
  nav.classList.remove('open');
  document.querySelector('.menu').setAttribute('aria-expanded', 'false');
  scrollTo(0, 0);
}
onhashchange = route;
window.addEventListener('popstate', route);
document.querySelector('.menu').onclick = (event) => {
  const isOpen = document.querySelector('#nav').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
  event.currentTarget.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
};
const themeButton = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('mjclasses-theme');
const preferredTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  themeButton.textContent = theme === 'dark' ? '☀' : '◐';
}
setTheme(savedTheme || preferredTheme);
themeButton.onclick = () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('mjclasses-theme', theme);
  setTheme(theme);
};
const siteHeader = document.querySelector('#site-header');
const updateHeader = () => siteHeader.classList.toggle('is-compact', window.scrollY > 28);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
const goalCards = [...document.querySelectorAll('.goal-card')];
function activateGoal(card) {
  goalCards.forEach((item) => {
    const active = item === card;
    item.classList.toggle('is-active', active);
    item.querySelector('.goal-toggle').setAttribute('aria-pressed', String(active));
  });
}
goalCards.forEach((card) => {
  card.addEventListener('pointerenter', () => activateGoal(card));
  card.addEventListener('focusin', () => activateGoal(card));
  card.querySelector('.goal-toggle').addEventListener('focus', () => activateGoal(card));
  card.querySelector('.goal-toggle').addEventListener('click', () => activateGoal(card));
});
function card(c) {
  const name = String(c.name || '').toLowerCase();
  let description = c.description || 'Course details are available from MJ Classes.';
  if (description === 'Learning support and academic guidance for students.') {
    if (name.includes('ssc')) description = 'School subject support for SSC learners in Classes 1-12.';
    else if (name.includes('cbse')) description = 'School subject support for CBSE learners in Classes 1-12.';
    else if (name.includes('english')) description = 'Reading practice to build fluency and confidence.';
    else if (name.includes('science')) description = 'Junior college Science support. Ask about subjects and current batches.';
    else if (name.includes('commerce')) description = 'Junior college Commerce support. Ask about subjects and current batches.';
  }
  return `<article class="course-card"><span class="icon">${esc(c.icon || '✳')}</span><small>${esc(c.category)}</small><h3>${esc(c.name)}</h3><p>${esc(description)}</p><button data-course="${esc(c.name)}">Explore course <span aria-hidden="true">→</span></button></article>`;
}
function matchesCourseFilter(course, filter) {
  const name = String(course.name || '').toLowerCase();
  if (filter === 'all') return true;
  if (filter === 'Science') return name.includes('science');
  if (filter === 'Commerce') return name.includes('commerce');
  if (filter === 'Entrance') return /\b(jee|neet|mht-cet|entrance)\b/i.test(name);
  if (filter === 'Professional') return /\b(ca|cs|cseet|b\.com|bba|professional)\b/i.test(name);
  return false;
}
let courseRenderTimer;
function courses(filter = 'all') {
  let list = db.courses.filter((c) => c.status !== 'Unpublished');
  document.querySelector('#home-courses').innerHTML = list.slice(0, 4).map(card).join('');
  const filtered = list.filter((c) => matchesCourseFilter(c, filter));
  const grid = document.querySelector('#all-courses');
  const updateGrid = () => {
    grid.innerHTML = filtered.map(card).join('');
    grid.dataset.activeFilter = filter;
    document.querySelector('#course-filter-empty').hidden = filtered.length > 0;
    document.querySelectorAll('[data-course]').forEach((button) => {
      button.onclick = () => {
        const course = db.courses.find((item) => item.name === button.dataset.course);
        const courseMessage = encodeURIComponent(
          `Hello MJ Classes, please share current fees and batch timings for ${course.name}.`,
        );
        open(
          `<h2>${esc(course.name)}</h2><p>${esc(course.description)}</p><p>Medium: ${esc(course.medium || 'Please enquire')}<br>Subjects: ${esc(course.subjects || 'Please enquire')}</p><a class="btn navy" href="https://wa.me/917387859144?text=${courseMessage}" target="_blank" rel="noreferrer">Ask about fees and batch timings</a><p><a class="under" href="#admission" onclick="close()">Request a free demo</a></p>`,
        );
      };
    });
    requestAnimationFrame(() => grid.classList.remove('is-filtering'));
  };
  clearTimeout(courseRenderTimer);
  if (grid.dataset.activeFilter) {
    grid.classList.add('is-filtering');
    courseRenderTimer = setTimeout(updateGrid, 120);
  } else {
    updateGrid();
  }
}
document.querySelectorAll('#course-filters button').forEach(
  (b) =>
  (b.onclick = () => {
    document
      .querySelectorAll('#course-filters button')
      .forEach((x) => {
        x.classList.remove('selected');
        x.setAttribute('aria-pressed', 'false');
      });
    b.classList.add('selected');
    b.setAttribute('aria-pressed', 'true');
    courses(b.dataset.filter);
  }),
);
courses();
renderPublicProof();
document.querySelector('#year').textContent = new Date().getFullYear();
function selectCourses() {
  let s = document.querySelector('[name=course]');
  s.innerHTML =
    '<option value="">Choose a course</option>' +
    db.courses.map((c) => `<option>${esc(c.name)}</option>`).join('');
}
selectCourses();
function renderPublicProof() {
  const published = (key) => db[key].filter((item) => item.status === 'Published');
  const faculty = published('faculty');
  const result = published('results');
  const testimonials = published('testimonials');
  const gallery = published('gallery').filter((item) => item.image);
  const facultyCard = (item) => `<article class="proof-card">${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">` : `<div class="proof-initial">${esc((item.name || 'MJ').trim().slice(0, 1).toUpperCase())}</div>`}<div><small>${esc(item.designation || item.subjects || 'MJ Classes faculty')}</small><h3>${esc(item.name)}</h3><p>${esc(item.qualification || '')}${item.experience ? ` · ${esc(item.experience)} experience` : ''}</p><p>${esc(item.introduction || '')}</p></div></article>`;
  const homeFaculty = document.querySelector('#home-faculty');
  if (faculty.length && homeFaculty) {
    homeFaculty.className = 'proof-grid';
    homeFaculty.innerHTML = faculty.slice(0, 3).map(facultyCard).join('');
  }
  const facultyList = document.querySelector('#faculty-list');
  if (faculty.length && facultyList) {
    facultyList.className = 'wrap proof-grid';
    facultyList.innerHTML = faculty.map(facultyCard).join('');
  }
  const resultsList = document.querySelector('#results-list');
  if (results.length && resultsList) {
    resultsList.className = 'proof-grid';
    resultsList.innerHTML = result.map((item) => `<article class="proof-card"><small>${esc(item.year || 'Student achievement')} · ${esc(item.class || '')} ${esc(item.board || '')}</small><h3>${esc(item.name)}</h3><b class="proof-score">${esc(item.percentage || item.marks || '')}</b><p>${esc(item.description || 'Achievement shared by MJ Classes.')}</p></article>`).join('');
  }
  const testimonialList = document.querySelector('#testimonial-list');
  if (testimonials.length && testimonialList) {
    testimonialList.className = 'wrap proof-grid';
    testimonialList.innerHTML = testimonials.map((item) => `<article class="proof-card quote-card"><div class="proof-stars">${'★'.repeat(Math.min(5, Math.max(0, Number(item.rating) || 0)))}</div><blockquote>“${esc(item.feedback)}”</blockquote><h3>${esc(item.name)}</h3><small>${esc(item.type || 'MJ Classes community')}</small></article>`).join('');
  }
  const galleryGrid = document.querySelector('#gallery-grid');
  const galleryEmpty = document.querySelector('#gallery-empty');
  if (gallery.length && galleryGrid && galleryEmpty) {
    galleryGrid.innerHTML = gallery.map((item) => `<figure class="gallery-tile"><img src="${esc(item.image)}" alt="${esc(item.title || 'MJ Classes photo')}" loading="lazy"><figcaption>${esc(item.title || 'MJ Classes')}</figcaption></figure>`).join('');
    galleryGrid.style.display = 'grid';
    galleryEmpty.hidden = true;
  }
}
document.querySelector('#enquiry-form').onsubmit = (e) => {
  e.preventDefault();
  let f = e.currentTarget,
    m = f.querySelector('.message');
  if (!f.reportValidity()) return;
  if (!/^\d{10}$/.test(f.mobile.value.replace(/\D/g, ''))) {
    m.textContent = 'Enter a valid 10-digit mobile number.';
    m.className = 'message error';
    return;
  }
  const values = Object.fromEntries(new FormData(f));
  const body = [
    'Hello MJ Classes, I would like to request a free demo class / admission details.',
    `Student: ${values.student}`,
    `Parent: ${values.parent}`,
    `Mobile: ${values.mobile}`,
    `Class: ${values.class}`,
    `Board: ${values.board || 'Not specified'}`,
    `Course: ${values.course}`,
    `Best time to contact: ${values.preferred_time || 'Any time'}`,
    values.message ? `Message: ${values.message}` : '',
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/917387859144?text=${encodeURIComponent(body)}`;
  const opened = window.open(url, '_blank');
  if (opened) opened.opener = null;
  m.textContent = opened
    ? 'WhatsApp opened with your enquiry. Press Send there to contact MJ Classes.'
    : 'Your enquiry is ready. Open WhatsApp to send it to MJ Classes.';
  m.className = 'message';
  if (!opened) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'Open WhatsApp';
    link.className = 'message-link';
    m.append(' ', link);
  }
};
function open(s) {
  document.querySelector('#modal-body').innerHTML = s;
  document.querySelector('#backdrop').hidden = false;
}
function close() {
  document.querySelector('#backdrop').hidden = true;
}
document.querySelector('#close-modal').onclick = close;
document.querySelector('#backdrop').onclick = (e) => {
  if (e.target.id === 'backdrop') close();
};
onkeydown = (e) => {
  if (e.key === 'Escape') close();
};
route();
