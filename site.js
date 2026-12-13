const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Kaydırınca küçük logo
const stick = () => document.body.classList.toggle('stuck', scrollY > 92);
addEventListener('scroll', stick, { passive: true }); stick();

// Telefon menüsü
$('.burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('.menu').classList.toggle('open'));

// Slayt
const slides = $$('.slide');
if (slides.length) {
  let i = 0, timer;
  const dots = $$('.dots button');
  const go = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  };
  const stop = () => clearInterval(timer);
  const play = () => { stop(); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(i + 1), 6000); };
  $('.prev').onclick = () => { go(i - 1); play(); };
  $('.next').onclick = () => { go(i + 1); play(); };
  dots.forEach((d, k) => d.onclick = () => { go(k); play(); });
  const box = $('.slider');
  box.onmouseenter = stop; box.onmouseleave = play;
  box.addEventListener('focusin', stop); box.addEventListener('focusout', play);
  play();
}

// Fotoğrafı büyütme
const dlg = $('dialog');
$$('button.pic').forEach(b => b.onclick = () => {
  const im = $('img', b);
  $('img', dlg).src = im.src; $('img', dlg).alt = im.alt; $('p', dlg).textContent = im.alt;
  dlg.showModal();
});
dlg.onclick = e => { if (e.target === dlg || e.target.closest('button')) dlg.close(); };

// Formlar: ziyaretçinin e-posta programını doldurulmuş açar
$$('form').forEach(f => f.onsubmit = e => {
  e.preventDefault();
  const d = [...new FormData(f)];
  const konu = f.dataset.konu || f.elements['Konu'].value;
  location.href = 'mailto:info@keremboru.com.tr?subject=' + encodeURIComponent(konu) +
    '&body=' + encodeURIComponent(d.map(([k, v]) => k + ': ' + v).join('\r\n'));
});
