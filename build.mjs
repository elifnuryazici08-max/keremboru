// Tüm sayfaları üretir:  node build.mjs
import { writeFileSync } from 'node:fs';
const out = new URL('./', import.meta.url);
const V = Date.now().toString(36);

const G = [
  { f: 'kutu-profil', ad: 'Kutu Profil', img: 'kare-kutu-profil.png', alt: [['Dikdörtgen Kutu Profiller', 'dikdortgen-kutu-profil.jpg'], ['Kare Kutu Profiller', 'kare-kutu-profil.png']], k: 'Kare ve dikdörtgen' },
  { f: 'npu-npi-profiller', ad: 'NPU-NPI Profiller', img: 'npu-npi-profiller.jpg', alt: [['NPU Profiller', 'npu-profil.jpg'], ['NPI Profiller', 'npi-profil.jpg']], k: 'NPU ve NPI' },
  { f: 'ipe-hea-heb-profiller', ad: 'IPE-HEA-HEB Profiller', img: 'ipe-hea-heb-profiller.jpg', alt: [['IPE Profiller', 'ipe-profil.jpg'], ['HEA Profiller', 'hea-profil.jpg'], ['HEB Profiller', 'heb-profil.jpg']], k: 'IPE, HEA ve HEB' },
  { f: 'borular', ad: 'Borular', img: 'sanayi-borulari.jpg', alt: [['Sanayi Boruları', 'sanayi-borulari.jpg'], ['Su ve Doğalgaz Boruları', 'su-dogalgaz-borulari.jpg']], k: 'Sanayi, su ve doğalgaz' },
  { f: 'saclar', ad: 'Saclar', img: 'saclar.jpg', alt: [['Saclar', 'saclar.jpg'], ['Baklava Saclar', 'baklava-saclar.jpg']], k: 'Siyah, baklavalı, paslanmaz' },
  { f: 'kosebent-ve-lamalar', ad: 'Köşebent ve Lamalar', img: 'kosebent-ve-lamalar.jpg', alt: [['Eşitkenar Köşebentler', 'esitkenar-kosebent.jpg'], ['Lamalar', 'lamalar.jpg']], k: 'Eşitkenar köşebent, lama' },
];

const P = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2.1z"/>',
  mail: '<rect x="2" y="4" width="20" height="16"/><path d="m2 6 10 7L22 6"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  fax: '<path d="M6 9V2h12v7M6 18H2V9h20v9h-4"/><path d="M6 14h12v8H6z"/>',
  right: '<path d="M4 12h16M14 6l6 6-6 6"/>', next: '<path d="m9 4 8 8-8 8"/>', prev: '<path d="m15 4-8 8 8 8"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  target: '<circle cx="11" cy="13" r="9"/><circle cx="11" cy="13" r="5"/><path d="m11 13 8-8M17 3v4h4"/>',
  hand: '<path d="m4 12 5 5L20 6"/><path d="M21 12a9 9 0 1 1-5-8"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
};
const F = {
  fb: '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z"/>',
  in: '<path d="M6.9 8.8H3.6V20h3.3zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-2.9 1.6V8.8H10V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.2z"/>',
  wa: '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.4-1.7A11.8 11.8 0 0 0 23.8 12c0-3.2-1.2-6.1-3.4-8.4z"/>',
};
const ic = n => P[n]
  ? `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`
  : `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${F[n]}</svg>`;

const WA = 'https://api.whatsapp.com/send?phone=905550442940', ext = 'target="_blank" rel="noopener"';
const social = `<div class="social"><a href="https://www.facebook.com/profile.php?id=100071802052732" ${ext} aria-label="Facebook">${ic('fb')}</a><a href="https://www.instagram.com/keremboruas/" ${ext} aria-label="Instagram">${ic('ig')}</a><a href="https://www.linkedin.com/in/u%C4%9Fur-erdo%C4%9Fan-a774b5380/" ${ext} aria-label="LinkedIn">${ic('in')}</a></div>`;

const nav = [
  ['index', 'Anasayfa'],
  ['hakkimizda', 'Kurumsal', [['hakkimizda', 'Hakkımızda'], ['misyon-vizyon', 'Misyon & Vizyon']]],
  ['urunlerimiz', 'Ürünlerimiz', G.map(g => [g.f, g.ad, g.img])],
  ['foto-galeri', 'Foto Galeri'], ['kariyer', 'Kariyer'], ['iletisim', 'İletişim'],
];
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;');
const menu = cur => nav.map(([f, t, s]) => {
  const on = f === cur || s?.some(x => x[0] === cur);
  const cur1 = x => x === cur ? ' aria-current="page"' : '';
  return `<li${on ? ' class="on"' : ''}><a href="${f}.html"${cur1(f)}>${t}${s ? ic('down') : ''}</a>${s ? `<div class="sub${s[0][2] ? ' wide' : ''}"><ul>${s.map(x => `<li><a href="${x[0]}.html"${cur1(x[0])}>${x[2] ? `<img src="img/${x[2]}" alt="" width="58" height="58">` : ''}${esc(x[1])}</a></li>`).join('')}</ul></div>` : ''}</li>`;
}).join('');

const cta = `<section class="cta"><div class="wrap"><h2>Ürünlerimiz hakkında daha fazla bilgi almak için bize ulaşın</h2><a class="btn" href="iletisim.html">İletişim Bilgilerimiz ${ic('right')}</a></div></section>`;

function page(file, title, desc, body, banner = true) {
  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#00a6ce">
<link rel="icon" href="img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600&family=Rubik:wght@400;500&display=swap">
<link rel="stylesheet" href="style.css?v=${V}">
</head>
<body>
<div class="top"><div class="wrap">
  <a class="logo-box" href="index.html"><img src="img/logo.jpg" width="270" height="160" alt="Kerem Boru ana sayfa"></a>
  <div class="info">
    <a href="tel:+902623352940" aria-label="Telefon: 0 (262) 335 29 40">${ic('phone')}<b>0 (262) 335 29 40</b></a>
    <a class="mail" href="mailto:info@keremboru.com.tr">${ic('mail')}<b>info@keremboru.com.tr</b></a>
    <a href="${WA}" ${ext}>${ic('wa')}<b>0 (555) 044 29 40</b></a>
  </div>
  ${social}
</div></div>
<nav class="bar" aria-label="Ana menü"><div class="wrap">
  <a class="logo-small" href="index.html"><img src="img/logo-small.png" width="165" height="50" alt="Kerem Boru"></a>
  <button class="burger" aria-label="Menü" aria-expanded="false">${ic('menu')}</button>
  <ul class="menu">${menu(file)}<li class="quote"><a href="${WA}&text=${encodeURIComponent('Merhaba, fiyat teklifi almak istiyorum.')}" ${ext}>Teklif Al</a></li></ul>
</div></nav>
<main>
${banner ? `<div class="banner"><img src="img/sayfa-baslik.jpg" alt=""><h1>${esc(banner === true ? title.split(' | ')[0] : banner)}</h1></div>` : ''}
${body}
</main>
<footer>
  <div class="wrap f">
    <div><img src="img/logo-footer.png" width="225" height="90" alt="Kerem Boru">${social}</div>
    <div><h2>Menü</h2><ul><li><a href="hakkimizda.html">Hakkımızda</a></li><li><a href="urunlerimiz.html">Ürünlerimiz</a></li><li><a href="foto-galeri.html">Foto Galeri</a></li><li><a href="kariyer.html">Kariyer</a></li><li><a href="iletisim.html">İletişim</a></li></ul></div>
    <div><h2>Ürünlerimiz</h2><ul>${G.map(g => `<li><a href="${g.f}.html">${g.ad}</a></li>`).join('')}</ul></div>
    <div><h2>İletişim Bilgilerimiz</h2><ul class="addr"><li>${ic('phone')}<a href="tel:+902623352940">0 (262) 335 29 40</a></li><li>${ic('fax')}<span>0 (262) 335 29 42</span></li><li>${ic('mail')}<a href="mailto:info@keremboru.com.tr">info@keremboru.com.tr</a></li><li>${ic('pin')}<span>Karadenizliler Mah. Ordulu Cad. No:15/2 Başiskele/KOCAELİ</span></li></ul></div>
  </div>
  <div class="copy"><div class="wrap">Copyright © 2026 Kerem Boru A.Ş. Tüm Hakları Saklıdır.</div></div>
</footer>
<a class="wa" href="${WA}" ${ext} aria-label="WhatsApp ile yazın">${ic('wa')}</a>
<dialog aria-label="Fotoğraf"><img src="data:," alt=""><p></p><button aria-label="Kapat">×</button></dialog>
<script src="site.js?v=${V}"></script>
</body>
</html>
`;
  writeFileSync(new URL(file + '.html', out), html);
}

const cards = `<div class="grid">${G.map(g => `<a class="card" href="${g.f}.html"><span class="pic"><img src="img/${g.img}" width="500" height="500" alt="${g.ad}"></span><span class="cap"><span><h3>${g.ad}</h3><small>${g.k}</small></span>${ic('right')}</span></a>`).join('')}</div>`;
const p1 = 'Kerem Boru A.Ş. sektöre yeni bir soluk kazandırmak adına Kocaeli Başiskele bölgesinde faaliyete başlamıştır. Yurtiçi ve yurtdışı bazlı projelere istenilen miktar ve zamanda ürün tedarik etmekte ve bu doğrultuda varlığını sürdürmeyi amaçlamaktadır.';
const p2 = 'Bünyemiz dahilinde Kutu profil, NPU-NPI profil, IPE-HEA-HEB profil, Ø323’e kadar Sanayi Boruları, Galvaniz Boru, Çelik Çekme Boru, 6 parmak Dişli Manşonlu Galvaniz Boru, Köşebent, Lama, Siyah Sac, Baklavalı Sac ve Paslanmaz Sac satışı yapılmaktadır. Satışını yapmakta olduğumuz ürünlerimizin tümü sertifikalıdır.';
const feats = `<ul class="feats"><li><img src="img/time.svg" alt="">Zamanında Teslimat</li><li><img src="img/technology.svg" alt="">Akıllı Teknoloji</li><li><img src="img/cogwheel.svg" alt="">Erişilebilir ve Uygun Fiyatlı</li></ul>`;
const panels = c => `<div class="panels${c}"><div class="panel"><h3>${ic('target')}VİZYONUMUZ</h3><p>Demir-çelik sektöründe güvenilir ve kalıcı olmak</p></div><div class="panel"><h3>${ic('hand')}MİSYONUMUZ</h3><ul><li>Değerli iş ortaklarımıza ihtiyaca uygun hizmet vermek</li><li>Kaliteli ve uygun malzemelerin hızlı şekilde sevkiyatını sağlamak</li></ul></div></div>`;
const S = ' | Kerem Boru';

page('index', 'Kerem Boru | Boru, Profil, Sac, Köşebent – Kocaeli', 'Kerem Boru A.Ş. Kocaeli Başiskele: kutu profil, NPU-NPI, IPE-HEA-HEB profiller, borular, saclar, köşebent ve lamalar. Tüm ürünler sertifikalıdır.', `
<section class="slider" aria-label="Tanıtım">
  <div class="slide tint on"><img src="img/slider-2.jpg" alt=""><div class="wrap"><h1>Kerem Boru</h1><p>Sektöre yeni bir soluk kazandırmak adına Kocaeli Başiskele bölgesinde faaliyete başlamıştır.</p><div class="btns"><a class="btn light" href="urunlerimiz.html">Ürünlerimiz</a><a class="btn line" href="iletisim.html">İletişim Bilgilerimiz</a></div></div></div>
  <div class="slide tint"><img src="img/slider-3.jpg" alt=""><div class="wrap"><h2>Boru, profil, sac, köşebent ve lama</h2><p>Satışını yapmakta olduğumuz ürünlerimizin tümü sertifikalıdır.</p><div class="btns"><a class="btn light" href="urunlerimiz.html">Ürünlerimiz</a><a class="btn line" href="hakkimizda.html">Hakkımızda</a></div></div></div>
  <div class="slide brand"><img src="img/slider-1.jpg" alt="Kerem Boru"><div class="wrap"><div class="btns"><a class="btn" href="hakkimizda.html">Hakkımızda</a></div></div></div>
  <button class="arrow prev" aria-label="Önceki">${ic('prev')}</button><button class="arrow next" aria-label="Sonraki">${ic('next')}</button>
  <div class="dots"><button class="on" aria-label="1. slayt"></button><button aria-label="2. slayt"></button><button aria-label="3. slayt"></button></div>
</section>
<section class="section"><div class="wrap"><div class="head"><h2 class="title">Ürünlerimiz</h2><a class="more" href="urunlerimiz.html">Tüm ürünler ${ic('right')}</a></div>${cards}</div></section>
<section class="section" style="padding-top:0"><div class="wrap about"><div><h2 class="title">Kerem Boru Hakkında</h2><p>${p1}</p><p>${p2}</p>${feats}</div>${panels('')}</div></section>
${cta}`, false);

page('urunlerimiz', 'Ürünlerimiz' + S, 'Kutu profil, NPU-NPI, IPE-HEA-HEB profiller, borular, saclar, köşebent ve lamalar.', `<section class="section"><div class="wrap">${cards}</div></section>${cta}`);

for (const g of G) page(g.f, g.ad + S, `${g.ad}: ${g.alt.map(a => a[0]).join(', ')}. Kerem Boru, Başiskele Kocaeli.`, `
<section class="section"><div class="wrap withside"><div class="grid two">${g.alt.map(([n, i]) => `<article class="card"><button class="pic" aria-label="${n} fotoğrafını büyüt"><img src="img/${i}" width="500" height="500" alt="${n}"></button><div class="cap"><h3>${n}</h3><a class="ask" href="${WA}&text=${encodeURIComponent('Merhaba, ' + n + ' hakkında fiyat bilgisi almak istiyorum.')}" ${ext} aria-label="${n} için WhatsApp'tan fiyat sor">Fiyat sor</a></div></article>`).join('')}</div>
<aside class="side"><h2>Ürünlerimiz</h2>${G.map(x => `<a${x === g ? ' class="on" aria-current="page"' : ''} href="${x.f}.html">${x.ad}</a>`).join('')}</aside></div></section>${cta}`);

page('hakkimizda', 'Hakkımızda' + S, p1, `<section class="section"><div class="wrap split"><div class="prose"><h2 class="title">Hakkımızda</h2><p>${p1}</p><p>${p2}</p></div><img class="ph" src="img/su-dogalgaz-borulari.jpg" width="500" height="500" alt="Su ve doğalgaz boruları"></div><div class="wrap">${feats}</div></section>${cta}`);
page('misyon-vizyon', 'Misyon & Vizyon' + S, 'Demir-çelik sektöründe güvenilir ve kalıcı olmak.', `<section class="section"><div class="wrap">${panels(' row')}</div></section>${cta}`);

const photos = [...new Map([...G.flatMap(g => [[g.ad, g.img], ...g.alt])].map(x => [x[1], x])).values(), ['Çelik borular', 'slider-2.jpg'], ['Boru ve profiller', 'slider-3.jpg'], ['Kerem Boru', 'slider-1.jpg']];
page('foto-galeri', 'Foto Galeri' + S, 'Kerem Boru ürün fotoğrafları.', `<section class="section"><div class="wrap gallery">${photos.map(([n, i]) => `<button class="pic" aria-label="${n} fotoğrafını büyüt"><img loading="lazy" src="img/${i}" alt="${n}"></button>`).join('')}</div></section>${cta}`);

const base = `<label>Ad Soyad *<input name="Ad Soyad" required autocomplete="name"></label><label>E-Posta *<input name="E-Posta" type="email" required autocomplete="email"></label><label>Telefon *<input name="Telefon" type="tel" required autocomplete="tel"></label>`;
const msg = `<label>Mesaj *<textarea name="Mesaj" required></textarea></label><button class="btn">Gönder</button>`;
page('kariyer', 'Kariyer' + S, 'Kerem Boru insan kaynakları formu.', `<section class="section"><div class="wrap split"><div class="prose"><h2 class="title">İnsan Kaynakları Formu</h2><p>İnsan kaynakları formunu doldurarak CV’nizi gönderebilirsiniz.</p><img class="ph" style="margin-top:30px" src="img/slider-4.jpg" alt="Şantiyede telsizle konuşan baretli çalışan"></div><form data-konu="İş Başvurusu">${base}${msg}<p class="note">Gönder’e bastığınızda e-posta programınız açılır. CV’nizi PDF olarak bu e-postaya ekleyin.</p></form></div></section>`);

page('iletisim', 'İletişim' + S, 'Karadenizliler Mah. Ordulu Cad. No:15/2 Başiskele/KOCAELİ. Telefon 0 (262) 335 29 40.', `<section class="section"><div class="wrap split"><div><h2 class="title">İletişim Bilgilerimiz</h2><p>İletişim formunu doldurarak ya da iletişim bilgilerimizden bizimle iletişime geçebilirsiniz.</p><ul class="contact">
<li>${ic('phone')}<span><small>Telefon</small><a href="tel:+902623352940">0 (262) 335 29 40</a></span></li><li>${ic('wa')}<span><small>WhatsApp</small><a href="${WA}" ${ext}>0 (555) 044 29 40</a></span></li><li>${ic('fax')}<span><small>Fax</small>0 (262) 335 29 42</span></li><li>${ic('mail')}<span><small>E-Posta</small><a href="mailto:info@keremboru.com.tr">info@keremboru.com.tr</a></span></li><li>${ic('pin')}<span><small>Adres</small>Karadenizliler Mah. Ordulu Cad. No:15/2 Başiskele/KOCAELİ</span></li><li>${social}</li></ul></div>
<form><h2>Bize yazın</h2>${base}<label>Konu *<input name="Konu" required></label>${msg}<p class="note">Gönder’e bastığınızda e-posta programınız açılır.</p></form></div></section>
<iframe class="map" loading="lazy" title="Kerem Boru haritada" src="https://www.google.com/maps?q=Karadenizliler+Mah.+Ordulu+Cad.+No:15+Ba%C5%9Fiskele+Kocaeli&output=embed"></iframe>`);
console.log('Tamam');
