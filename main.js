// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Menü öffnen' : 'Menü schließen');
  nav.classList.toggle('open', !open);
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));

// Header border once scrolled
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Fade sections in on scroll
const revealables = document.querySelectorAll('.section-head, .topic, .pairs, .about-grid > *, .chapter');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealables.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Termine: vergangene ausblenden, den nächsten in der Leiste oben zeigen
const leiste = document.querySelector('.next-termin');
if (leiste) {
  const DAUER = 3 * 60 * 60 * 1000;
  const kommend = [...document.querySelectorAll('.termin')].filter(li => {
    const vorbei = Date.parse(li.querySelector('time').dateTime) + DAUER < Date.now();
    li.hidden = vorbei;
    return !vorbei;
  });
  if (kommend.length) {
    const li = kommend[0];
    const [tag, zeit] = ['time strong', 'time span'].map(s => li.querySelector(s).textContent);
    const ort = li.querySelector('.termin-ort').textContent.split(',')[0];
    leiste.querySelector('b').textContent = 'Nächster Termin';
    leiste.querySelector('.next-text').textContent = `${tag}, ${zeit}: ${li.querySelector('h3').textContent}, ${ort}`;
  } else {
    leiste.hidden = true;
    document.getElementById('termine').hidden = true;
    document.querySelector('.nav a[href="#termine"]').hidden = true;
  }
}
