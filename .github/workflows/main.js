// Navigation: sitzt unter der Demo-Leiste, rutscht beim Scrollen mit; ab dem Scrollen weiß
const nav = document.getElementById('nav');
const demo = document.querySelector('.demo');
const navPruefen = () => {
  const h = demo ? demo.offsetHeight : 0;
  document.documentElement.style.setProperty('--demo-h', h + 'px');
  nav.style.top = Math.max(0, h - scrollY) + 'px';
  nav.classList.toggle('scrolled', scrollY > h + 40);
};
addEventListener('scroll', navPruefen, { passive: true });
addEventListener('resize', navPruefen);
navPruefen();

// Mobilmenü
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
const menuSetzen = offen => {
  menu.classList.toggle('open', offen);
  nav.classList.toggle('menu-open', offen);
  burger.setAttribute('aria-expanded', offen);
  burger.setAttribute('aria-label', offen ? 'Close menu' : 'Open menu');
  const [a, b] = burger.children;
  a.style.transform = offen ? 'translateY(3.75px) rotate(45deg)' : '';
  b.style.transform = offen ? 'translateY(-3.75px) rotate(-45deg)' : '';
  document.body.style.overflow = offen ? 'hidden' : '';
};
burger.addEventListener('click', () => menuSetzen(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuSetzen(false)));

// Leistungen wählen im Formular gleich die passende Leistung vor
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
  const box = document.querySelector(`#form input[value="${a.dataset.service}"]`);
  if (box) box.checked = true;
}));

// Leistungen: Bild rechts wechselt beim Überfahren
const svcBilder = document.querySelectorAll('.svc-pic img');
const svcZeilen = document.querySelectorAll('.svc-row');
svcZeilen.forEach(r => {
  const zeigen = () => {
    svcZeilen.forEach(x => x.classList.toggle('on', x === r));
    svcBilder.forEach(b => b.classList.toggle('on', b.dataset.i === r.dataset.i));
  };
  r.addEventListener('mouseenter', zeigen);
  r.addEventListener('focus', zeigen);
});

// Innen-Leiste: Pfeile blättern um eine Karte, Balken zeigt die Position
const rail = document.getElementById('rail');
const bar = document.getElementById('railBar');
const prev = document.getElementById('railPrev'), next = document.getElementById('railNext');
const railPruefen = () => {
  const max = rail.scrollWidth - rail.clientWidth;
  const anteil = Math.min(1, rail.clientWidth / rail.scrollWidth);
  bar.style.width = anteil * 100 + '%';
  bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * (1 / anteil - 1) * 100 : 0}%)`;
  prev.disabled = rail.scrollLeft < 4;
  next.disabled = rail.scrollLeft > max - 4;
};
const schritt = () => rail.querySelector('.card').offsetWidth + 20;
prev.addEventListener('click', () => rail.scrollBy({ left: -schritt(), behavior: 'smooth' }));
next.addEventListener('click', () => rail.scrollBy({ left: schritt(), behavior: 'smooth' }));
rail.addEventListener('scroll', railPruefen, { passive: true });
addEventListener('resize', railPruefen);
railPruefen();
