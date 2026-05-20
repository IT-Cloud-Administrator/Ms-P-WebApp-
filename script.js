// Riverside Academy Demo Website (vanilla JS)

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

// Mobile nav
const navToggle = $('#navToggle');
const siteNav = $('#siteNav');

function setNav(open){
  if(!siteNav) return;
  siteNav.classList.toggle('is-open', open);
  navToggle?.setAttribute('aria-expanded', String(open));
  navToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle?.addEventListener('click', () => {
  const open = !siteNav.classList.contains('is-open');
  setNav(open);
});

// Close nav after clicking a link on mobile
$$('#siteNav a').forEach(a => a.addEventListener('click', () => setNav(false)));

// Close nav when clicking outside
document.addEventListener('click', (e) => {
  if(!siteNav || !navToggle) return;
  const clickedInside = siteNav.contains(e.target) || navToggle.contains(e.target);
  if(!clickedInside) setNav(false);
});

// Announcement rotator
const announcements = [
  'Admissions Open for 2026 • Apply by 30 September',
  'Open Day • First Saturday of each month • 09:00–12:00',
  'New STEM Lab • Weekly experiments for Grades 5–12',
  'Aftercare & Clubs • Sports, arts, robotics, debate'
];
let annIndex = 0;
const annEl = $('#announcementText');
setInterval(() => {
  if(!annEl) return;
  annIndex = (annIndex + 1) % announcements.length;
  annEl.textContent = announcements[annIndex];
}, 7000);

// Gallery slider
const galleryItems = [
  { src: 'images/campus.jpg', caption: 'Modern campus spaces' },
  { src: 'images/classroom.jpg', caption: 'Innovative learning environments' },
  { src: 'images/students.jpg', caption: 'Student life and leadership' },
  { src: 'images/hero.jpg', caption: 'Welcome to Riverside Academy' }
];
let gIndex = 0;
const gImg = $('#galleryImage');
const gCap = $('#galleryCaption');

function showGallery(i){
  gIndex = (i + galleryItems.length) % galleryItems.length;
  const item = galleryItems[gIndex];
  if(gImg){
    gImg.src = item.src;
    gImg.alt = item.caption;
  }
  if(gCap) gCap.textContent = item.caption;
}

$('#prevBtn')?.addEventListener('click', () => showGallery(gIndex - 1));
$('#nextBtn')?.addEventListener('click', () => showGallery(gIndex + 1));

// Form helpers
function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setMsg(el, msg, ok=false){
  if(!el) return;
  el.textContent = msg;
  el.style.color = ok ? '#9ff3d6' : '#fecaca';
}

// Tour form (demo only)
$('#tourForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const msg = $('#tourMsg');
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const date = form.date.value;

  if(name.length < 2) return setMsg(msg, 'Please enter your full name.');
  if(!validateEmail(email)) return setMsg(msg, 'Please enter a valid email address.');
  if(!date) return setMsg(msg, 'Please choose a preferred date.');

  // Demo: show success and reset
  setMsg(msg, `Thanks ${name}! We’ll email you to confirm a tour on ${date}.`, true);
  form.reset();
});

// Contact form (demo only)
$('#contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const msg = $('#contactMsg');
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const topic = form.topic.value;
  const message = form.message.value.trim();

  if(name.length < 2) return setMsg(msg, 'Please enter your name.');
  if(!validateEmail(email)) return setMsg(msg, 'Please enter a valid email address.');
  if(!topic) return setMsg(msg, 'Please select a topic.');
  if(message.length < 10) return setMsg(msg, 'Message should be at least 10 characters.');

  setMsg(msg, 'Message sent (demo). Replace this with real email/API integration.', true);
  form.reset();
});

// Footer year
const yearEl = $('#year');
if(yearEl) yearEl.textContent = String(new Date().getFullYear());

// Optional: format post dates to user locale
$$('.date[data-date]').forEach(el => {
  const iso = el.getAttribute('data-date');
  if(!iso) return;
  const d = new Date(iso + 'T00:00:00');
  if(Number.isNaN(d.getTime())) return;
  el.textContent = d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
});
