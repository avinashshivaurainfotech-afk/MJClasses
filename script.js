const { t, subscribe } = window.mjI18n;
const seed = {
  courses: [
    ['Classes 1–10 SSC', 'School Education'],
    ['Classes 1–10 CBSE', 'School Education'],
    ['11th–12th Commerce', 'Commerce'],
    ['11th–12th Science', 'Science'],
    ['Sanskar Classes', 'Values and Culture'],
  ].map((x, i) => ({
    name: x[0],
    category: x[1],
    description: [
      'School subject support for SSC learners in Classes 1-10.',
      'School subject support for CBSE learners in Classes 1-10.',
      'Build practical business knowledge and confidence for your next step.',
      'Science learning support for 11th and 12th.',
      'Prayers, Abhang, shlokas, good habits and etiquette for children.',
    ][i],
    icon: ['01', '02', '₹', '∑', '✦'][i],
  })),
  faculty: [],
  students: [
    {
      name: 'Demo Student A',
      parent: 'Demo Parent',
      mobile: '9000000001',
      class: 'Class 10',
      board: 'SSC',
      course: 'Classes 1–10 SSC',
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
  ['commerce', '11th commerce', '12th commerce'].includes(String(course.name || '').trim().toLowerCase())
    ? {
        ...course,
        name: '11th–12th Commerce',
        category: 'Commerce',
        description: 'Build practical business knowledge and confidence for your next step.',
      }
    : course,
);
db.courses = db.courses.map((course) =>
  ['science', '11th science', '12th science'].includes(String(course.name || '').trim().toLowerCase())
    ? {
        ...course,
        name: '11th–12th Science',
        category: 'Science',
        description: 'Science learning support for 11th and 12th.',
      }
    : course,
);
db.courses = db.courses.map((course) => {
  const name = String(course.name || '').trim().toLowerCase().replace(/[–—]/g, '-');
  if (name === 'classes 1-12 ssc') {
    return {
      ...course,
      name: 'Classes 1–10 SSC',
      description: 'School subject support for SSC learners in Classes 1-10.',
    };
  }
  if (name === 'classes 1-12 cbse') {
    return {
      ...course,
      name: 'Classes 1–10 CBSE',
      description: 'School subject support for CBSE learners in Classes 1-10.',
    };
  }
  return course;
});
db.courses = db.courses.filter(
  (course) => !['11th commerce', '12th science', '12th commerce'].includes(String(course.name || '').trim().toLowerCase()),
);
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
  const target = document.getElementById(id);
  const page = target?.matches('.page') ? target : target?.closest('.page');
  const pageId = page?.id || 'home';
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === pageId));
  // Sections with their own menu link, such as Sanskar Classes, are highlighted instead of their page.
  const currentId = document.querySelector(`#nav a[href="#${CSS.escape(id)}"]`) ? id : pageId;
  document.querySelectorAll('#nav a[href^="#"]').forEach((link) => {
    if (link.getAttribute('href') === `#${currentId}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  setMenu(false);
  if (!target || target === page) scrollTo(0, 0);
  else requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
onhashchange = route;
window.addEventListener('popstate', route);
const navPanel = document.querySelector('#nav');
const menuButton = document.querySelector('.menu');
function setMenu(isOpen) {
  navPanel.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}
menuButton.onclick = () => setMenu(!navPanel.classList.contains('open'));
// Also covers tapping the link of the page that is already open, which fires no hashchange.
document.addEventListener('click', (event) => {
  if (!menuButton.contains(event.target) && (!navPanel.contains(event.target) || event.target.closest('a'))) setMenu(false);
});
const themeButton = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('mjclasses-theme');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
}
setTheme(savedTheme || 'light');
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
const courseIcons = {
  sanskar: '<path d="M3.5 13.5c1 4.500 4 7 8.500 7s7.500-2.500 8.500-7c-2.500 1.300-5.500 2-8.500 2s-6-.7-8.500-2Z"/><path d="M12 3.500c3 3.200 3.500 5.500 2 7.200-1 1.100-3 1.100-4 0-1.500-1.700-1-4 2-7.200Z"/>',
  school: '<path d="M12 6.5C10 5 7 4.5 3.5 4.7v13C7 17.500 10 18 12 19.500c2-1.500 5-2 8.500-1.800v-13C17 4.500 14 5 12 6.500Z"/><path d="M12 6.500v13"/>',
  commerce: '<path d="M4 20h16"/><path d="M6.500 20v-6M12 20V10M17.500 20V5"/><path d="m5 9 5-4 3 2 4-4"/>',
  science: '<path d="M9.500 3.500h5M10.500 3.500v6L5 18.500a1.500 1.500 0 0 0 1.300 2.200h11.400a1.500 1.500 0 0 0 1.300-2.200l-5.500-9v-6"/><path d="M7.800 15h8.400"/>',
};
function courseTheme(c) {
  const text = `${c.category || ''} ${c.name || ''}`.toLowerCase();
  return ['sanskar', 'commerce', 'science', 'school'].find((key) => text.includes(key)) || '';
}
function card(c) {
  const theme = courseTheme(c);
  const icon = theme
    ? `<svg viewBox="0 0 24 24" focusable="false">${courseIcons[theme]}</svg>`
    : esc(c.icon || '✳');
  const name = String(c.name || '').toLowerCase();
  let description = c.description || 'Course details are available from MJ Classes.';
  if (description === 'Learning support and academic guidance for students.') {
    if (name.includes('ssc')) description = 'School subject support for SSC learners in Classes 1-10.';
    else if (name.includes('cbse')) description = 'School subject support for CBSE learners in Classes 1-10.';
    else if (name.includes('english')) description = 'Reading practice to build fluency and confidence.';
    else if (name.includes('science')) description = 'Junior college Science support. Ask about subjects and current batches.';
    else if (name.includes('commerce')) description = 'Junior college Commerce support. Ask about subjects and current batches.';
  }
  return `<article class="course-card${theme ? ` course-card--${theme}` : ''}"><div class="course-card-top"><span class="icon" aria-hidden="true">${icon}</span><small>${esc(c.category)}</small></div><h3>${esc(c.name)}</h3><p>${esc(description)}</p><button type="button" data-course="${esc(c.name)}">Explore course <span aria-hidden="true">→</span></button></article>`;
}
function matchesCourseFilter(course, filter) {
  const name = String(course.name || '').toLowerCase();
  if (filter === 'all') return true;
  if (filter === 'Science') return name.includes('science');
  if (filter === 'Commerce') return name.includes('commerce');
  if (filter === 'Sanskar') return name.includes('sanskar');
  if (filter === 'Entrance') return /\b(jee|neet|mht-cet|entrance)\b/i.test(name);
  if (filter === 'Professional') return /\b(ca|cs|cseet|b\.com|bba|professional)\b/i.test(name);
  return false;
}
function labelCourseButtons() {
  document.querySelectorAll('[data-course]').forEach((button) => {
    button.setAttribute('aria-label', t('Explore course: {name}', { name: t(button.dataset.course) }));
  });
}
subscribe(labelCourseButtons);
let courseRenderTimer;
function courses(filter = 'all') {
  let list = db.courses.filter((c) => c.status !== 'Unpublished');
  document.querySelector('#home-courses').innerHTML = list.slice(0, 4).map(card).join('');
  const filtered = list.filter((c) => matchesCourseFilter(c, filter));
  const grid = document.querySelector('#all-courses');
  const updateGrid = () => {
    grid.innerHTML = filtered.map(card).join('');
    labelCourseButtons();
    grid.dataset.activeFilter = filter;
    document.querySelector('#course-filter-empty').hidden = filtered.length > 0;
    document.querySelectorAll('[data-course]').forEach((button) => {
      button.onclick = () => {
        const course = db.courses.find((item) => item.name === button.dataset.course);
        const courseLink = window.mjWhatsappLink(
          t('Hello MJ Classes, please share current fees and batch timings for {course}.', { course: t(course.name) }),
        );
        openModal(
          `<h2>${esc(course.name)}</h2><p>${esc(course.description)}</p><p>Medium: ${esc(course.medium || 'Please enquire')}<br>Subjects: ${esc(course.subjects || 'Please enquire')}</p><a class="btn navy" href="${esc(courseLink)}" target="_blank" rel="noreferrer">Ask about fees and batch timings</a><p><a class="under" href="#admission" data-close-modal>Request a free demo</a></p>`,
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
if (document.querySelector('#practice-test-list')) {
const materialClassFilter = document.querySelector('#materials-class-filter');
const materialSubjectFilter = document.querySelector('#materials-subject-filter');
function filterStudyMaterials() {
  const classValue = materialClassFilter.value;
  const subjectValue = materialSubjectFilter.value;
  let visible = 0;
  document.querySelectorAll('.hub-resource-card').forEach((item) => {
    const matchesClass = classValue === 'all' || item.dataset.materialClass === classValue;
    const matchesSubject = subjectValue === 'all' || item.dataset.materialSubject === subjectValue;
    item.hidden = !(matchesClass && matchesSubject);
    if (!item.hidden) visible += 1;
  });
  document.querySelector('#materials-empty').hidden = visible > 0;
}
materialClassFilter.onchange = filterStudyMaterials;
materialSubjectFilter.onchange = filterStudyMaterials;

const practiceTests = {
  science: {
    title: 'Science foundations',
    questions: [
      { prompt: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], answer: 1 },
      { prompt: 'Which gas do plants absorb during photosynthesis?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], answer: 2 },
      { prompt: 'What is the chemical formula for water?', options: ['CO2', 'H2O', 'O2', 'NaCl'], answer: 1 },
      { prompt: 'Which energy source is renewable?', options: ['Coal', 'Petrol', 'Solar energy', 'Natural gas'], answer: 2 },
      { prompt: 'Speed is calculated as:', options: ['Time / distance', 'Distance / time', 'Distance x time', 'Mass / time'], answer: 1 },
    ],
  },
  commerce: {
    title: 'Commerce foundations',
    questions: [
      { prompt: 'Which equation is the basis of accounting?', options: ['Assets = Liabilities + Capital', 'Assets = Capital - Liabilities', 'Profit = Assets + Capital', 'Sales = Assets + Expenses'], answer: 0 },
      { prompt: 'What is an asset?', options: ['A resource owned or controlled by a business', 'An amount owed to a supplier', 'A personal expense', 'A business loss'], answer: 0 },
      { prompt: 'What does revenue usually describe?', options: ['Money invested by the owner', 'Income earned from business activities', 'A loan repayment', 'A liability'], answer: 1 },
      { prompt: 'How is profit commonly calculated?', options: ['Expenses - income', 'Assets + liabilities', 'Income - expenses', 'Capital - assets'], answer: 2 },
      { prompt: 'A cash book records:', options: ['Only credit sales', 'Cash and bank transactions', 'Only stock counts', 'Employee attendance'], answer: 1 },
    ],
  },
};
const practiceTestList = document.querySelector('#practice-test-list');
const practicePlayer = document.querySelector('#practice-test-player');
const practiceForm = document.querySelector('#practice-test-form');
const practiceQuestions = document.querySelector('#practice-test-questions');
const practiceTitle = document.querySelector('#practice-test-title');
const practiceTimer = document.querySelector('#practice-test-timer');
const practiceResult = document.querySelector('#practice-test-result');
const practiceSubmit = practiceForm.querySelector('[type="submit"]');
const practiceAgain = document.querySelector('#practice-test-again');
let activePractice = null;
let secondsLeft = 300;
let practiceTimerId = null;
let showPracticeResult = () => {};
subscribe(() => showPracticeResult());
function stopPracticeTimer() {
  clearInterval(practiceTimerId);
  practiceTimerId = null;
}
function updatePracticeTimer() {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');
  practiceTimer.textContent = `${minutes}:${seconds}`;
}
function finishPracticeTest(timedOut = false) {
  stopPracticeTimer();
  const answers = new FormData(practiceForm);
  const score = activePractice.questions.reduce(
    (total, question, index) => {
      const selected = answers.get(`question-${index}`);
      return total + (selected !== null && Number(selected) === question.answer ? 1 : 0);
    },
    0,
  );
  practiceQuestions.querySelectorAll('input').forEach((input) => { input.disabled = true; });
  practiceSubmit.hidden = true;
  practiceAgain.hidden = false;
  practiceResult.hidden = false;
  showPracticeResult = () => {
    practiceResult.textContent = `${timedOut ? `${t('Time is up.')} ` : ''}${t('You scored {score} out of {total}. This demo score is not saved.', { score, total: activePractice.questions.length })}`;
  };
  showPracticeResult();
}
function startPracticeTest(key) {
  activePractice = practiceTests[key];
  if (!activePractice) return;
  secondsLeft = 300;
  updatePracticeTimer();
  practiceTitle.textContent = activePractice.title;
  practiceResult.hidden = true;
  practiceAgain.hidden = true;
  practiceSubmit.hidden = false;
  practiceQuestions.innerHTML = activePractice.questions.map((question, index) =>
    `<fieldset class="hub-question"><legend>${index + 1}. <span>${esc(question.prompt)}</span></legend>${question.options.map((option, optionIndex) => `<label class="hub-option"><input type="radio" name="question-${index}" value="${optionIndex}" required><span>${esc(option)}</span></label>`).join('')}</fieldset>`,
  ).join('');
  practicePlayer.hidden = false;
  practiceListVisibility(true);
  practicePlayer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  stopPracticeTimer();
  practiceTimerId = setInterval(() => {
    secondsLeft -= 1;
    updatePracticeTimer();
    if (secondsLeft <= 0) finishPracticeTest(true);
  }, 1000);
}
function practiceListVisibility(testStarted) {
  practiceTestList.hidden = testStarted;
}
practiceTestList.querySelectorAll('[data-test-start]').forEach((button) => {
  button.addEventListener('click', () => startPracticeTest(button.dataset.testStart));
});
practiceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (practiceForm.reportValidity()) finishPracticeTest();
});
document.querySelector('#practice-test-cancel').addEventListener('click', () => {
  stopPracticeTimer();
  practicePlayer.hidden = true;
  practiceListVisibility(false);
});
practiceAgain.addEventListener('click', () => startPracticeTest(Object.keys(practiceTests).find((key) => practiceTests[key] === activePractice)));
}
function renderPublicProof() {
  const published = (key) => db[key].filter((item) => item.status === 'Published');
  const faculty = published('faculty');
  const results = published('results');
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
    const resultsFilters = document.querySelector('#results-filters');
    const yearFilter = document.querySelector('#results-year-filter');
    const classFilter = document.querySelector('#results-class-filter');
    const boardFilter = document.querySelector('#results-board-filter');
    const addFilterOptions = (select, values, label) => {
      select.innerHTML = `<option value="all">All ${label}</option>` + [...new Set(values.filter(Boolean))].sort().map((value) => `<option value="${esc(value)}">${esc(value)}</option>`).join('');
    };
    addFilterOptions(yearFilter, results.map((item) => item.year), 'academic years');
    addFilterOptions(classFilter, results.map((item) => item.class), 'classes');
    addFilterOptions(boardFilter, results.map((item) => item.board), 'boards');
    resultsFilters.hidden = false;
    const renderResults = () => {
      const filtered = results.filter((item) =>
        (yearFilter.value === 'all' || String(item.year || '') === yearFilter.value)
        && (classFilter.value === 'all' || String(item.class || '') === classFilter.value)
        && (boardFilter.value === 'all' || String(item.board || '') === boardFilter.value),
      );
      resultsList.className = 'proof-grid';
      resultsList.innerHTML = filtered.length
        ? filtered.map((item) => `<article class="proof-card"><small>${esc(item.year || 'Student achievement')} · ${esc(item.class || '')} ${esc(item.board || '')}</small><h3>${esc(item.name)}</h3><b class="proof-score">${esc(item.percentage || item.marks || '')}</b><p>${esc(item.description || 'Achievement shared by MJ Classes.')}</p></article>`).join('')
        : '<p class="hub-no-materials">No verified results match those filters.</p>';
    };
    yearFilter.onchange = renderResults;
    classFilter.onchange = renderResults;
    boardFilter.onchange = renderResults;
    renderResults();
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
    t('Hello MJ Classes, I would like to request a free demo class / admission details.'),
    t('Student: {value}', { value: values.student }),
    t('Parent: {value}', { value: values.parent }),
    t('Mobile: {value}', { value: values.mobile }),
    t('Class: {value}', { value: values.class }),
    t('Board: {value}', { value: values.board || t('Not specified') }),
    t('Course: {value}', { value: values.course }),
    t('Best time to contact: {value}', { value: values.preferred_time || t('Any time') }),
    values.message ? t('Message: {value}', { value: values.message }) : '',
  ].filter(Boolean).join('\n');
  const url = window.mjWhatsappLink(body);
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
function openModal(s) {
  document.querySelector('#modal-body').innerHTML = s;
  document.querySelector('#backdrop').hidden = false;
}
function closeModal() {
  document.querySelector('#backdrop').hidden = true;
}
document.querySelector('#close-modal').onclick = closeModal;
document.querySelector('#backdrop').onclick = (e) => {
  if (e.target.id === 'backdrop' || e.target.closest('[data-close-modal]')) closeModal();
};
onkeydown = (e) => {
  if (e.key !== 'Escape') return;
  closeModal();
  if (navPanel.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
};
route();
