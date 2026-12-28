const seed = {
  courses: [
    ['Classes 1–10 SSC', 'School Education'],
    ['Classes 1–10 CBSE', 'School Education'],
    ['English Reading', 'School Education'],
    ['11th Science', 'Junior College'],
    ['11th Commerce', 'Junior College'],
    ['12th Science', 'Junior College'],
    ['12th Commerce', 'Junior College'],
  ].map((x, i) => ({
    name: x[0],
    category: x[1],
    description: 'Learning support and academic guidance for students.',
    icon: ['01', '02', 'Aa', '∑', '₹', '⚗', '↗'][i],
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
const fields = {
  courses: ['name', 'category', 'description', 'medium', 'subjects', 'status'],
  faculty: [
    'name',
    'designation',
    'qualification',
    'experience',
    'subjects',
    'introduction',
    'image',
    'status',
  ],
  students: ['name', 'parent', 'mobile', 'class', 'board', 'course', 'status'],
  results: ['name', 'class', 'board', 'marks', 'percentage', 'year', 'description', 'status'],
  testimonials: ['name', 'type', 'feedback', 'rating', 'status'],
  gallery: ['title', 'category', 'image', 'status'],
  enquiries: ['student', 'parent', 'mobile', 'class', 'board', 'course', 'preferred_time', 'message', 'status'],
  announcements: ['title', 'category', 'date', 'description', 'status'],
  content: ['name', 'heading', 'description', 'status'],
};
const names = {
  Dashboard: 'Dashboard',
  courses: 'Courses',
  faculty: 'Faculty',
  students: 'Students',
  results: 'Results',
  testimonials: 'Testimonials',
  gallery: 'Gallery',
  enquiries: 'Admission Enquiries',
  announcements: 'Announcements',
  content: 'Website Content',
  settings: 'Settings',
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
let active = 'Dashboard',
  timer;
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function save() {
  localStorage.setItem('mjclasses-data', JSON.stringify(db));
}
function toast(s) {
  const t = document.querySelector('#toast');
  t.textContent = s;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), 2200);
}
function route() {
  const adminRoute = location.pathname.startsWith('/admin');
  document.body.classList.toggle('admin-route', adminRoute);
  if (adminRoute) {
    const authenticated = sessionStorage.getItem('mjclasses-admin-auth') === '1';
    const dashboardPath = location.pathname.replace(/\/+$/, '') === '/admin';
    if (dashboardPath && !authenticated) {
      history.replaceState(null, '', '/admin/login');
      location.pathname = '/admin/login';
      return;
    }
    document.querySelectorAll('.page').forEach((p) =>
      p.classList.toggle('active', p.id === (authenticated && dashboardPath ? 'admin' : 'admin-login')),
    );
    if (authenticated && dashboardPath) render();
    return;
  }
  let id = (location.hash || '#home').slice(1);
  if (id === 'admin' || id === 'admin-login') {
    location.replace(
      sessionStorage.getItem('mjclasses-admin-auth') === '1' ? '/admin' : '/admin/login',
    );
    return;
  }
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('active', p.id === id));
  document.querySelector('#nav').classList.remove('open');
  if (id === 'admin') render();
  scrollTo(0, 0);
}
onhashchange = route;
window.addEventListener('popstate', route);
document.querySelector('.menu').onclick = () =>
  document.querySelector('#nav').classList.toggle('open');
function card(c) {
  return `<article class="course-card"><span class="icon">${esc(c.icon || '✳')}</span><small>${esc(c.category)}</small><h3>${esc(c.name)}</h3><p>${esc(c.description || 'Course details are available from MJ Classes.')}</p><button data-course="${esc(c.name)}">Explore course →</button></article>`;
}
function courses(filter = 'all') {
  let list = db.courses.filter((c) => c.status !== 'Unpublished');
  document.querySelector('#home-courses').innerHTML = list.slice(0, 4).map(card).join('');
  document.querySelector('#all-courses').innerHTML = list
    .filter((c) => filter === 'all' || c.category === filter)
    .map(card)
    .join('');
  document.querySelectorAll('[data-course]').forEach(
    (b) =>
      (b.onclick = () => {
        let c = db.courses.find((x) => x.name === b.dataset.course);
        const courseMessage = encodeURIComponent(
          `Hello MJ Classes, please share current fees and batch timings for ${c.name}.`,
        );
        open(
          `<h2>${esc(c.name)}</h2><p>${esc(c.description)}</p><p>Medium: ${esc(c.medium || 'Please enquire')}<br>Subjects: ${esc(c.subjects || 'Please enquire')}</p><a class="btn navy" href="https://wa.me/917058212507?text=${courseMessage}" target="_blank" rel="noreferrer">Ask about fees and batch timings</a><p><a class="under" href="#admission" onclick="close()">Request a free demo</a></p>`,
        );
      }),
  );
}
document.querySelectorAll('#course-filters button').forEach(
  (b) =>
    (b.onclick = () => {
      document
        .querySelectorAll('#course-filters button')
        .forEach((x) => x.classList.remove('selected'));
      b.classList.add('selected');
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
  const url = `https://wa.me/917058212507?text=${encodeURIComponent(body)}`;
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
document.querySelector('#show-password').onclick = (e) => {
  let p = document.querySelector('#password');
  p.type = p.type === 'password' ? 'text' : 'password';
  e.target.textContent = p.type === 'password' ? 'Show' : 'Hide';
};
document.querySelector('#forgot').onclick = () =>
  toast('Password recovery is unavailable in this demo.');
document.querySelector('#login-form').onsubmit = (e) => {
  e.preventDefault();
  let f = e.currentTarget,
    m = f.querySelector('.message');
  if (f.email.value === 'demo@mjclasses.in' && f.password.value === 'MJClasses123') {
    sessionStorage.setItem('mjclasses-admin-auth', '1');
    location.href = '/admin';
    toast('Demo login successful');
  } else {
    m.textContent = 'Use the demo credentials shown below.';
    m.className = 'message error';
  }
};
document.querySelector('#logout').onclick = () => {
  sessionStorage.removeItem('mjclasses-admin-auth');
  location.href = '/admin/login';
};
function render() {
  document.querySelector('#admin-title').textContent = names[active];
  document.querySelector('#admin-nav').innerHTML = Object.keys(names)
    .filter((k) => k !== 'Dashboard')
    .concat('Dashboard')
    .map(
      (k) =>
        `<button data-mod="${k}" class="${active === k ? 'selected' : ''}"><span>✳</span><em>${names[k]}</em></button>`,
    )
    .join('');
  document.querySelectorAll('[data-mod]').forEach(
    (b) =>
      (b.onclick = () => {
        active = b.dataset.mod;
        render();
      }),
  );
  if (active === 'Dashboard') dashboard();
  else if (active === 'settings') settings();
  else table(active);
}
function dashboard() {
  let n = (k) => db[k].length,
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    vals = Array(12).fill(0);
  db.enquiries.forEach((x) => vals[new Date(x.created || Date.now()).getMonth()]++);
  let max = Math.max(1, ...vals);
  document.querySelector('#admin-panel').innerHTML =
    `<div class="admin-heading"><div><h2>Good to see you.</h2><p>MJ Classes demo workspace at a glance.</p></div></div><div class="stats">${[
      ['Courses', n('courses')],
      ['Faculty', n('faculty')],
      ['Students', n('students')],
      ['Admission enquiries', n('enquiries')],
      ['Published results', db.results.filter((x) => x.status === 'Published').length],
    ]
      .map(
        (x) =>
          `<article class="stat"><small>${x[0]}</small><b>${x[1]}</b><em>Local demo data</em></article>`,
      )
      .join(
        '',
      )}</div><div class="dash-grid"><article class="panel"><h3>Monthly admission enquiries</h3><div class="bars">${months.map((m, i) => `<div class="bar"><i style="height:${Math.max(5, (vals[i] / max) * 120)}px"></i><span>${m}</span></div>`).join('')}</div></article><article class="panel"><h3>Course distribution</h3><p>Sample programme categories</p><div class="dist"><div><span>School education</span><i><b style="width:43%"></b></i><strong>3</strong></div><div><span>Junior college</span><i><b style="width:57%"></b></i><strong>4</strong></div></div><h3>Admission status</h3>${['New', 'Contacted', 'Follow-up', 'Admitted', 'Closed'].map((s) => `<p>${s}: ${db.enquiries.filter((x) => x.status === s).length}</p>`).join('')}</article><article class="panel"><h3>Recent activity</h3><p>${
      db.enquiries
        .slice(0, 4)
        .map((x) => esc(x.student) + ' · admission enquiry')
        .join('<br>') || 'No local activity yet.'
    }</p></article><article class="panel"><h3>Demo records</h3><p>Initial student records are fictional examples. Replace or remove them before sharing.</p></article></div>`;
}
function row(k, r, i) {
  let status = r.status || 'Published';
  return `<tr data-status="${esc(status)}" data-cat="${esc(r.category || '')}">${fields[k]
    .slice(0, 6)
    .map((f) => `<td>${esc(r[f] || '—')}</td>`)
    .join(
      '',
    )}<td><span class="pill">${esc(status)}</span></td><td class="row-actions"><button data-view="${i}">View</button><button data-edit="${i}">Edit</button>${['courses', 'faculty', 'results', 'testimonials', 'gallery', 'content'].includes(k) ? `<button data-pub="${i}">${status === 'Published' ? 'Hide' : 'Publish'}</button>` : ''}<button class="del" data-del="${i}">Delete</button></td></tr>`;
}
function table(k) {
  let q = (document.querySelector('#admin-search').value || '').toLowerCase(),
    rs = db[k]
      .map((r, i) => ({ r, i }))
      .filter((x) => JSON.stringify(x.r).toLowerCase().includes(q));
  document.querySelector('#admin-panel').innerHTML =
    `<div class="admin-heading"><div><h2>${names[k]}</h2><p>${k === 'students' ? 'Fictional demo student records. ' : ''}Manage local demo content.</p></div><button id="add" class="btn navy">＋ Add record</button></div><div class="toolbar"><input id="module-search" placeholder="Search ${names[k]}" value="${esc(q)}">${k === 'enquiries' ? '<select id="status-filter"><option>All statuses</option><option>New</option><option>Contacted</option><option>Follow-up</option><option>Admitted</option><option>Closed</option></select>' : ''}${k === 'courses' ? '<select id="category-filter"><option>All categories</option><option>School Education</option><option>Junior College</option></select>' : ''}</div><div class="table-wrap"><table class="data"><thead><tr>${fields[
      k
    ]
      .slice(0, 6)
      .map((f) => `<th>${f.toUpperCase()}</th>`)
      .join(
        '',
      )}<th>STATUS</th><th>ACTIONS</th></tr></thead><tbody id="rows">${rs.map((x) => row(k, x.r, x.i)).join('') || '<tr><td class="empty-row">No records found.</td></tr>'}</tbody></table></div><p class="module-note">Saved in this browser only. Avoid sensitive student information.</p>`;
  document.querySelector('#add').onclick = () => edit(k);
  document.querySelector('#module-search').oninput = (e) => {
    document.querySelector('#admin-search').value = e.target.value;
    table(k);
    document.querySelector('#module-search').focus();
  };
  document
    .querySelector('#status-filter')
    ?.addEventListener('change', (e) =>
      document
        .querySelectorAll('#rows tr')
        .forEach(
          (t) =>
            (t.hidden =
              e.target.value !== 'All statuses' && !t.dataset.status.includes(e.target.value)),
        ),
    );
  document
    .querySelector('#category-filter')
    ?.addEventListener('change', (e) =>
      document
        .querySelectorAll('#rows tr')
        .forEach(
          (t) =>
            (t.hidden =
              e.target.value !== 'All categories' && !t.dataset.cat.includes(e.target.value)),
        ),
    );
  document
    .querySelectorAll('[data-edit]')
    .forEach((b) => (b.onclick = () => edit(k, +b.dataset.edit)));
  document
    .querySelectorAll('[data-del]')
    .forEach((b) => (b.onclick = () => del(k, +b.dataset.del)));
  document.querySelectorAll('[data-pub]').forEach(
    (b) =>
      (b.onclick = () => {
        let r = db[k][+b.dataset.pub];
        r.status = r.status === 'Published' ? 'Unpublished' : 'Published';
        save();
        render();
      }),
  );
  document
    .querySelectorAll('[data-view]')
    .forEach((b) => (b.onclick = () => view(k, +b.dataset.view)));
}
function edit(k, i = null) {
  let old = i === null ? {} : db[k][i],
    html = fields[k]
      .map((f) => {
        if (f === 'status')
          return `<label>${f}<select name="status">${['Published', 'Unpublished', 'New', 'Contacted', 'Follow-up', 'Admitted', 'Closed', 'Approved', 'Rejected'].map((s) => `<option ${old.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>`;
        if (f === 'category')
          return `<label>${f}<select name="category">${(k === 'gallery' ? ['Classroom', 'Faculty', 'Students', 'Events', 'Activities', 'Infrastructure'] : ['School Education', 'Junior College']).map((s) => `<option>${s}</option>`).join('')}</select></label>`;
        if (f === 'image')
          return `<label>image<input name="image" type="file" accept="image/*"></label>`;
        if (['description', 'feedback', 'message', 'introduction', 'subjects'].includes(f))
          return `<label>${f}<textarea name="${f}">${esc(old[f] || '')}</textarea></label>`;
        return `<label>${f}<input name="${f}" value="${esc(old[f] || '')}"></label>`;
      })
      .join('');
  open(
    `<div class="eyebrow">${i === null ? 'CREATE' : 'UPDATE'} · ${names[k]}</div><h2>${i === null ? 'Add' : 'Edit'} record</h2><form id="record">${html}<button class="btn navy">Save ↗</button></form>`,
  );
  document.querySelector('#record').onsubmit = async (e) => {
    e.preventDefault();
    let d = { ...old };
    for (let [f, v] of new FormData(e.currentTarget)) {
      if (f === 'image' && v.size) d.image = await dataURL(v);
      else d[f] = v;
    }
    if (i === null) db[k].unshift(d);
    else db[k][i] = d;
    save();
    close();
    render();
    toast('Saved locally');
  };
}
function dataURL(f) {
  return new Promise((ok) => {
    let r = new FileReader();
    r.onload = () => ok(r.result);
    r.readAsDataURL(f);
  });
}
function del(k, i) {
  open(
    '<h2>Delete this record?</h2><p>This removes it from local demo data in this browser.</p><button id="yes" class="btn navy">Delete</button>',
  );
  document.querySelector('#yes').onclick = () => {
    db[k].splice(i, 1);
    save();
    close();
    render();
    toast('Record deleted');
  };
}
function view(k, i) {
  let r = db[k][i];
  open(
    `<div class="eyebrow">${names[k]} · DETAILS</div><h2>${esc(r.name || r.student || r.title || 'Record')}</h2>${r.image ? `<img src="${esc(r.image)}" style="max-width:100%;max-height:160px">` : ''}${Object.entries(
      r,
    )
      .map(([a, b]) => `<p><b>${esc(a)}:</b> ${esc(b)}</p>`)
      .join('')}`,
  );
}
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
document.querySelector('#admin-search').oninput = () => {
  if (active !== 'Dashboard' && active !== 'settings') table(active);
};
document.querySelector('#side-toggle').onclick = () =>
  document.querySelector('#admin').classList.toggle('collapsed');
document.querySelector('#profile').onclick = () => {
  active = 'settings';
  render();
};
document.querySelector('#admin-panel').onclick = (e) => {
  let b = e.target.closest('[data-mod]');
  if (b) {
    active = b.dataset.mod;
    render();
  }
};
function settings() {
  let s = {};
  try {
    s = JSON.parse(localStorage.getItem('mjclasses-settings') || '{}');
  } catch {}
  document.querySelector('#admin-panel').innerHTML =
    `<div class="admin-heading"><div><h2>Settings</h2><p>Institute information and demo preferences.</p></div></div><div class="settings"><article><h3>Institute information</h3><label>Institute name<input name="institute" value="${esc(s.institute || 'MJ CLASSES')}"></label><label>Contact<input name="phone" value="${esc(s.phone || '+91 70582 12507')}"></label><label>Address<textarea name="address">${esc(s.address || 'Office No. 11, Siddeshwari Corner, Diva Antilia, Wing-B, Rasayani, Maharashtra 410220, India.')}</textarea></label><label>Opening hours<input name="hours" value="${esc(s.hours || 'Monday–Saturday: 8:30 AM–8:00 PM')}"></label><button class="btn navy" id="save-settings">Save settings</button></article><article><h3>Admin profile</h3><label>Name<input name="adminName" value="${esc(s.adminName || 'Administrator')}"></label><label>Email<input name="adminEmail" value="${esc(s.adminEmail || 'demo@mjclasses.in')}"></label><h3>Theme</h3><p>Warm ivory · cream · navy and gold</p><div class="notice">Logo: assets/mj-classes-logo.png. Place the original logo there.</div></article></div>`;
  document.querySelector('#save-settings').onclick = () => {
    let x = {};
    document
      .querySelectorAll('.settings input,.settings textarea')
      .forEach((i) => (x[i.name] = i.value));
    localStorage.setItem('mjclasses-settings', JSON.stringify(x));
    toast('Settings saved locally');
  };
}
route();
