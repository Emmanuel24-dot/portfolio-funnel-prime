/* =========================================================
   Funnel-Prime : contenus modifiables + interactions
   👉 Tout ce qui est à personnaliser se trouve dans CONFIG.
   ========================================================= */
const CONFIG = {
  whatsapp: '22890066236',                       // numéro sans + ni espaces
  messenger: 'https://m.me/IFAMBI.RODRIGUE',
  facebook: 'https://www.facebook.com/share/19Ve8MREFS/?mibextid=wwXIfr',


  /* Réalisations : utilisées par le carrousel 3D ET par la grille.
     Données reprises du vrai portfolio funnel-prime.com.
     Les 6 premiers (avec lien en ligne) apparaissent dans la grille, les autres via « Voir toutes ». */
  cdn: 'https://d1yei2z3i6k35z.cloudfront.net/12037771/',
  projects: [
    { title: 'Femme Diamant', desc: 'Une page qui présente un accompagnement avec un univers féminin et affirmé.',            type: 'Landing page',        ctx: 'Accompagnement',          img: '6aec915d88fba2.13284248_L%C3%A9muel-Business.png',  url: 'https://tanguyifambi07.systeme.io/560edf19' },
    { title: 'Snaaak', desc: 'Un parcours conçu pour aider les clients à prendre rendez-vous avec un agent immobilier.',                   type: 'Page de prise de RDV', ctx: 'Agent immobilier',       img: '6aec91fb260fe5.15171687_RADO-BUSINESS.png',         url: 'https://papitoguyb.systeme.io/4960ce9a-fbd2da57' },
    { title: 'Fondation 10/20', desc: 'Une page de vente pour présenter clairement les actions de la Fondation 10/20.',          type: 'Page de vente',       ctx: 'Fondation 10/20',         img: '6b0d827fc131a6.34584485_Euphoriste-BUSINESS.png',   url: 'https://www.funnel-prime.com/e6a3077f-6ce7fed6' },
    { title: 'Femme Entrepreneur', desc: 'Une page d’inscription qui met en avant une masterclass et son programme.',       type: 'Landing page',        ctx: 'Masterclass',             img: '6b0d82d6b2a3f8.30527710_Isis-BUSINESS.png',         url: 'https://www.funnel-prime.com/27b18402-cbf1684d' },
    { title: 'Le Petit Produit Digital', desc: 'Une présentation simple pour expliquer le contenu du produit et faciliter sa commande.', type: 'Page de vente',       ctx: 'Produit digital',         img: '6aec927178d178.15505848_Loure-Business.png',        url: 'https://tanguyifambi07.systeme.io/d2212c22' },
    { title: 'Les Pépites', desc: 'Une page de présentation dédiée à un programme de coaching en groupe.',              type: 'Page de vente',       ctx: 'Coaching collectif',      img: '6aec925c6b8ce0.71023756_Porcher-Business.png',      url: 'https://www.funnel-prime.com/27b18402-0bd5bcfd-064fddb8' },
    // Galerie (captures sans nom sur le site d'origine) - À COMPLÉTER : noms et types si Rodrigue les donne
    { title: 'DAD Cashflow', desc: 'La page de formation de Christopher Seguy, avec une image claire et premium.',   type: 'Page de formation', ctx: 'Formation de Christopher Seguy', img: '6a163bf1cdfd34.58003663_DAD-CFT.png', url: '' },
    { title: 'Réalisation 08', type: 'Page Systeme.io', ctx: '', img: '6b0d83d1998fe5.91730650_Laraaa.png', url: '' },
    { title: 'Réalisation 09', type: 'Page Systeme.io', ctx: '', img: '6b0d845bbb23a9.54259141_Class-EUpho.png', url: '' },
    { title: 'Réalisation 10', type: 'Page Systeme.io', ctx: '', img: '69ee0945c11121.22065738_Sans-titre-7-JYU.png', url: '' },
    { title: 'Réalisation 11', type: 'Page Systeme.io', ctx: '', img: '6a163addac91e4.85979732_FD-Portfolio.png', url: '' },
    { title: 'Réalisation 12', type: 'Page Systeme.io', ctx: '', img: '6a96148ea7d9b7.83729824_Bien-nayya.png', url: '' },
    { title: 'Réalisation 13', type: 'Page Systeme.io', ctx: '', img: '69ee0de6083117.72876861_Sa-8786HBR.png', url: '' },
    { title: 'Réalisation 14', type: 'Page Systeme.io', ctx: '', img: '69ee07fdbec473.54465379_Sans-titre-7-cvnh.png', url: '' },
    { title: 'Réalisation 15', type: 'Page Systeme.io', ctx: '', img: '69edfaf06faf36.56099755_Sans-titre-7-5QG.png', url: '' },
    { title: 'Réalisation 16', type: 'Page Systeme.io', ctx: '', img: '69edfbcfa7e456.74266694_portbv.png', url: '' },
    { title: 'Réalisation 17', type: 'Page Systeme.io', ctx: '', img: '69ee08f057b9c0.83867780_Gaba-gy.png', url: '' },
    { title: 'Réalisation 18', type: 'Page Systeme.io', ctx: '', img: '6a9617f43f4d05.52247382_Low-cost.png', url: '' },
    { title: 'Réalisation 19', type: 'Page Systeme.io', ctx: '', img: '69ee0a455a8de1.67753793_OOOKAY.png', url: '' },
    { title: 'Réalisation 20', type: 'Page Systeme.io', ctx: '', img: '69ee17a40a8156.70049693_Sans-YU797.png', url: '' },
    { title: 'Réalisation 21', type: 'Page Systeme.io', ctx: '', img: '6a9622e809edd8.66993473_Lets-gooo.png', url: '' },
    { title: 'Réalisation 22', type: 'Page Systeme.io', ctx: '', img: '69ee0d4c8b0f41.87403882_Portefoli.png', url: '' },
    { title: 'Réalisation 23', type: 'Page Systeme.io', ctx: '', img: '69ee0f86e8e565.01039522_Sans-titre-7-BBN294.png', url: '' },
    { title: 'Réalisation 24', type: 'Page Systeme.io', ctx: '', img: '69ee0f10060917.51226442_Sans-titre-7-CVB56.png', url: '' },
  ],
  featured: 6,

  /* Témoignages réels repris du site funnel-prime.com */
  testimonials: [
    { n: 'Amina Sankharé', r: 'Cornéothérapeute (msk_Institut)', img: '6b0dd957eed1a2.99351303_IMG_7632.PNG',
      q: 'Le tunnel correspond parfaitement à l’image que je voulais pour mon activité. Tout est élégant, féminin et très professionnel. La connexion avec mon site a été faite proprement et sans problème. Merci pour ton écoute et ton excellent travail.' },
    { n: 'Christopher Seguy', r: 'CEO Dad Cashflow', img: '6b0dd9a2d26b48.26373885_hf_20260221_142008_b6f884ea-32c6-47f9-8894-8e67095e181c.jpeg',
      q: 'La page de ma formation DAD Cashflow a désormais une vraie image premium. Elle est claire, beaucoup plus professionnelle et transmet exactement ce que je voulais. Merci pour ton sérieux.' },
    { n: 'Maxim de GT', r: 'Coach en développement personnel', img: '6b0ddd5267afa9.81656216_7daeb448e86861a6b64904e2c26620fa.jpg',
      q: 'J’avais besoin d’une page claire pour présenter mon accompagnement. Le résultat est facile à parcourir et reflète beaucoup mieux l’univers de mon activité.' },
    { n: 'Christelle', r: 'Formatrice en ligne', img: '6b0ddce2e83f08.29757798_60ed4c305bb9111bd58fbd0622283069.jpg',
      q: 'La structure de la page m’a aidée à mieux présenter ma formation et les étapes pour s’inscrire. Les échanges ont été simples et le rendu correspond à ce que je recherchais.' },
    { n: 'Belouse Nestant', r: 'Fondatrice d’Excellence Académie', img: '6b0dd9c3389c29.17161074_photo_1_2026-02-06_20-23-36.jpg',
      q: 'La plateforme de formation est propre, moderne et très agréable à utiliser. Tout a été pensé pour offrir une bonne expérience aux élèves d’Excellence Académie.' },
    { n: 'Hélène Besset', r: 'Distributrice de potion magique', img: '6b0dd9da6cee21.93539039_photo_2025-12-31_10-13-03.jpg',
      q: 'Mon activité est aujourd’hui plus facile à comprendre. Le rendu inspire confiance et donne envie aux personnes de découvrir ce que je propose et de me contacter.' },
    { n: 'Angéle', r: 'Créatrice de formation', img: '6b0dddd3a19104.37508104_b9424279a4dc4d1c178e73c81b553b94.jpg',
      q: 'J’ai apprécié le soin apporté aux détails et la façon dont mon offre a été mise en valeur. La page est plus claire et mes visiteurs trouvent rapidement les informations utiles.' },
    { n: 'Thomas', r: 'Coach et consultant', img: '6b0dde238d2ee2.07735482_1c9977ec9510dc6b825968333ac13983.jpg',
      q: 'Le tunnel m’a permis de rassembler la présentation de mon offre et la prise de contact dans un parcours cohérent. Je suis satisfait(e) du résultat et de l’accompagnement.' },
  ],

  /* Témoignages vidéo (Wistia) du site d'origine */
  videos: [
    { id: '5y7jddq60q', aspect: 0.547945205479452 },
    { id: '8e9svymxp9', aspect: 0.5504587155963303 },
  ],
};

/* ---------- Liens de contact ---------- */
const wa = (txt = '') => `https://wa.me/${CONFIG.whatsapp}${txt ? '?text=' + encodeURIComponent(txt) : ''}`;
document.querySelectorAll('[data-link]').forEach(a => {
  const k = a.dataset.link;
  a.href = k === 'whatsapp' ? wa('Bonjour Rodrigue, je viens de votre site.') : CONFIG[k];
});
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Prévisualisation (lightbox) ---------- */
const P = CONFIG.projects, src = p => CONFIG.cdn + p.img;
const lb = document.getElementById('lb');
function openProject(i) {
  const p = P[i];
  document.getElementById('lbType').textContent = p.type;
  document.getElementById('lbTitle').textContent = p.title;
  const img = document.getElementById('lbImg'); img.src = src(p); img.alt = `Aperçu : ${p.title}`;
  const live = document.getElementById('lbLive');
  live.hidden = !p.url; if (p.url) live.href = p.url;
  document.getElementById('lbOrder').href = wa(`Bonjour Rodrigue, j'aimerais un projet similaire à « ${p.title} ».`);
  lb.querySelector('.lb-body').scrollTop = 0;
  lb.showModal();
}
document.getElementById('lbClose').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* ---------- Grille des réalisations ---------- */
const grid = document.getElementById('grid');
grid.innerHTML = P.map((p, i) => `
  <article class="proj rv${i >= CONFIG.featured ? ' more' : ''}" style="--d:${(i % 2) * .08}s">
    <div class="thumb">
      <img src="${src(p)}" alt="Aperçu : ${p.title}" loading="lazy">
      <div class="over"><button class="btn glass" data-i="${i}"><svg class="eye" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Prévisualiser la page</button></div>
    </div>
    <div class="body">
      <div class="bt"><h3>${p.title}</h3><span class="tag">${p.type}</span></div>
      <p>${p.desc || 'Une page conçue et configurée sur Systeme.io.'}</p>
      <a class="order" href="${wa(`Bonjour Rodrigue, j'aimerais un projet similaire à « ${p.title} ».`)}" target="_blank" rel="noopener">Commander un projet similaire →</a>
    </div>
  </article>`).join('');
grid.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) openProject(+b.dataset.i); });
const showAll = document.getElementById('showAll');
if (P.length <= CONFIG.featured) showAll.hidden = true;
showAll.onclick = () => {
  const all = grid.classList.toggle('all');
  showAll.textContent = all ? 'Réduire' : 'Voir toutes les réalisations';
  grid.querySelectorAll('.more').forEach(el => el.classList.add('in'));
  if (!all) document.getElementById('realisations').scrollIntoView();
};

/* ---------- Carrousel : vu de l'intérieur d'un cylindre (défilement en rond, sans fin) ---------- */
const stage = document.getElementById('stage');
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mobile = () => stage.clientWidth < 700;
const RING = 20;                                       // cartes réparties sur le cylindre
const deck = []; while (deck.length < RING) deck.push(...P.map((p, i) => i));
deck.length = RING;
stage.innerHTML = '<div class="ring">' + deck.map(pi => {
  const p = P[pi];
  return `<button class="card" data-i="${pi}" aria-label="Prévisualiser ${p.title}"><div class="art" style="background-image:url('${src(p)}')"></div></button>`;
}).join('') + '</div>';
const ring = stage.firstElementChild;
ring.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openProject(+c.dataset.i); });

const cards = [...ring.children], N = cards.length, STEP = 360 / N;
const SPEED = 4;                                       // degrés par seconde
let RAD, PER, ang = 0, last = performance.now();
function size() {
  const vw = stage.clientWidth, m = mobile();
  RAD = vw * (m ? 1.05 : .62);                         // rayon du cylindre
  const W = 2 * Math.PI * RAD / N - (m ? 10 : 18);     // largeur d'une carte (sans chevauchement)
  const H = W * 1.25;
  PER = RAD * (m ? .7 : .62);                          // distance de vue : carte du fond ≈ 62 % de sa taille
  stage.style.setProperty('--w', W + 'px'); stage.style.setProperty('--h', H + 'px');
  stage.style.setProperty('--sh', Math.min(H * 1.05, vw * (m ? 1.1 : .42)) + 'px');
  stage.style.perspective = PER + 'px';
  cards.forEach((c, i) => { c.style.transform = `rotateY(${i * STEP}deg) translateZ(${-RAD}px)`; });
  render();
}
function render() {
  ring.style.transform = `translateZ(${PER}px) rotateY(${ang}deg)`;  // l'œil est au centre du cylindre
  cards.forEach((c, i) => {
    const cos = Math.cos((i * STEP + ang) * Math.PI / 180);         // 1 = au fond, 0 = sur le côté
    const vis = cos > .2;
    c.style.visibility = vis ? '' : 'hidden';
    c.tabIndex = cos > .6 ? 0 : -1;
  });
}
function loop(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  ang = (ang + dt * SPEED) % 360; render();           // ne s'arrête jamais, même au survol
  requestAnimationFrame(loop);
}
addEventListener('resize', size);
size();
if (!reduce) requestAnimationFrame(loop);

/* ---------- Témoignages (colonnes défilantes) ---------- */
const tmHTML = list => list.map(t => `
  <figure class="tm card-ui"><span class="stars" aria-hidden="true">★★★★★</span><p>« ${t.q} »</p>
  <figcaption class="who">${t.img ? `<img src="${CONFIG.cdn + t.img}" alt="" loading="lazy">` : `<i>${t.n.split(' ').map(s => s[0]).join('').slice(0, 2)}</i>`}<div><b>${t.n}</b><small>${t.r}</small></div></figcaption></figure>`).join('');
/* Trois colonnes verticales : gauche et droite montent, celle du milieu descend */
const T = CONFIG.testimonials, cols = [[], [], []];
T.forEach((t, i) => cols[i % 3].push(t));
const tmCols = document.getElementById('tmCols');
if (tmCols) tmCols.innerHTML = cols.map((list, k) => {
  const h = tmHTML(list);
  return `<div class="tm-col${k === 1 ? ' down' : ''}"><div class="tm-vtrack" style="--dur:${38 + k * 4}s">${h}<div class="tm-dup" aria-hidden="true">${h}</div></div></div>`;
}).join('');
/* Sur mobile : une seule colonne avec tous les avis */
if (tmCols) { const h = tmHTML(T); tmCols.insertAdjacentHTML('beforeend', `<div class="tm-col all"><div class="tm-vtrack" style="--dur:70s">${h}<div class="tm-dup" aria-hidden="true">${h}</div></div></div>`); }

/* ---------- Témoignages vidéo (Wistia) ---------- */
const vids = document.getElementById('videos');
if (vids && CONFIG.videos.length) {
  const add = src => { const s = document.createElement('script'); s.src = src; s.async = true; if (src.endsWith('.js') && src.includes('/embed/')) s.type = 'module'; document.head.appendChild(s); };
  add('https://fast.wistia.com/player.js');
  vids.innerHTML = CONFIG.videos.map(v => {
    add(`https://fast.wistia.com/embed/${v.id}.js`);
    return `<div class="phone"><span class="btns" aria-hidden="true"></span><div class="bezel"><div class="screen">
      <div class="sbar" aria-hidden="true"><span>9:41</span><span class="si"><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1 4.4a9.9 9.9 0 0 1 14 0l-1.4 1.4a7.9 7.9 0 0 0-11.2 0z"/></svg><span class="bat"><i></i></span></span></div>
      <span class="island" aria-hidden="true"><i></i></span>
      <wistia-player media-id="${v.id}" aspect="${v.aspect}" player-color="8052FF"></wistia-player></div></div></div>`;
  }).join('');
}

/* ---------- Avant / Après ---------- */
document.querySelectorAll('.ba').forEach(ba =>
  ba.querySelector('input').addEventListener('input', e => ba.style.setProperty('--pos', e.target.value + '%')));

/* ---------- Valeur ajoutée : les chiffres 1 à 5 apparaissent l'un après l'autre en descendant ---------- */
const nio = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); nio.unobserve(e.target); }
}), { rootMargin: '0px 0px -30% 0px' });
document.querySelectorAll('#nsteps li').forEach(li => nio.observe(li));

/* ---------- Compteurs ---------- */
function count(el) {
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
  const fmt = v => pre + v.toFixed(dec).replace('.', ',') + suf;
  if (reduce) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 1400;
  const step = now => { const p = Math.min(1, (now - t0) / dur); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- Apparition au scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(count);
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll('.rv, .progress').forEach(el => io.observe(el));

/* ---------- Nav : ombre au scroll + lien actif ---------- */
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const navLinks = [...document.querySelectorAll('#links a[href^="#"]:not(.btn)')];
const ind = document.getElementById('ind');
const activeLink = () => navLinks.find(a => a.classList.contains('active'));
// la pastille lumineuse glisse jusqu'au lien visé
function moveInd(a) {
  if (!a) { ind.style.opacity = 0; return; }
  ind.style.width = a.offsetWidth + 'px';
  ind.style.transform = `translateX(${a.offsetLeft}px)`;
  ind.style.opacity = 1;
}
const setActive = href => { navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === href)); moveInd(activeLink()); };
let lockSpy = false, lockTimer;
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !lockSpy) setActive('#' + e.target.id);
}), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => {
  const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s);
  // au clic : la pastille glisse directement vers le lien cliqué,
  // sans s'arrêter sur les sections traversées pendant le défilement
  a.addEventListener('click', () => {
    setActive(a.getAttribute('href'));
    lockSpy = true; clearTimeout(lockTimer);
    lockTimer = setTimeout(() => lockSpy = false, 1200);
  });
});
addEventListener('scrollend', () => { if (lockSpy) { clearTimeout(lockTimer); lockTimer = setTimeout(() => lockSpy = false, 100); } });
// la barre change de taille pendant l'animation : on recale la pastille
header.addEventListener('transitionend', () => moveInd(activeLink()));
header.addEventListener('animationend', () => moveInd(activeLink()));
addEventListener('resize', () => moveInd(activeLink()));
document.fonts && document.fonts.ready.then(() => moveInd(activeLink()));

/* ---------- Changement de thème (clair / sombre, mémorisé) ---------- */
const root = document.documentElement, sysDark = matchMedia('(prefers-color-scheme: dark)');
const effTheme = () => root.dataset.theme || (sysDark.matches ? 'dark' : 'light');
const syncTheme = () => {
  root.dataset.eff = effTheme();
  document.getElementById('themeBtn').setAttribute('aria-label', effTheme() === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
};
document.getElementById('themeBtn').onclick = () => {
  const next = effTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) { /* stockage bloqué : le choix vaut pour cette visite */ }
  syncTheme();
};
sysDark.addEventListener('change', syncTheme);
syncTheme();

/* ---------- Logos qui défilent un à un dans le titre ---------- */
(() => {
  // les deux carrés restent fixes : seuls les logos à l'intérieur défilent
  const tiles = [...document.querySelectorAll('#rot .tile')].map(t => [...t.querySelectorAll('.lg')]);
  const n = tiles.length ? tiles[0].length : 0;
  if (n < 2 || reduce) return;
  let i = 0;
  setInterval(() => {
    const p = i, j = (i + 1) % n;
    tiles.forEach((lgs, k) => setTimeout(() => {
      const prev = lgs[p];
      prev.classList.replace('on', 'out');
      lgs[j].classList.remove('out');
      lgs[j].classList.add('on');
      setTimeout(() => prev.classList.remove('out'), 650);
    }, k * 120));
    i = j;
  }, 1800);
})();

/* ---------- Fond liquide irisé du hero (shader WebGL, en pause hors écran) ---------- */
(() => {
  const cv = document.getElementById('liquid'), hero = document.getElementById('accueil');
  const gl = cv && cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;                                     // sinon : dégradé CSS animé de secours
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `#ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
  uniform vec2 r;uniform float t;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
  void main(){
    // « Liquid abstract » : un liquide sombre traversé de fines veines lumineuses (caustiques), concentré à droite
    vec2 uv=gl_FragCoord.xy/r.y*1.15;float T=t*.035;
    vec2 q=vec2(fbm(uv+vec2(0.,T)),fbm(uv+vec2(5.2,1.3)-T*.8));
    vec2 w=vec2(fbm(uv+2.6*q+vec2(1.7,9.2)+T*1.2),fbm(uv+2.6*q+vec2(8.3,2.8)-T));
    float f=fbm(uv+2.4*w+T*.3);
    float f2=fbm(uv*1.7+3.1*q-vec2(T*.6,0.));
    // veines : lignes de niveau très fines du liquide, avec un halo qui s'éteint vite
    float v1=.008/(abs(f-.5)+.022);
    float v2=.005/(abs(f2-.52)+.022);
    float veins=clamp(v1*.9+v2*.55,0.,4.);
    // palette violette du site
    vec3 dark=vec3(.067,.063,.086), deep=vec3(.16,.06,.42), brand=vec3(.502,.322,1.), hot=vec3(.86,.78,1.);
    vec3 body=mix(dark,deep,smoothstep(.3,.8,f))+brand*.35*smoothstep(.45,.9,w.x);  // nappe de fond
    vec3 c=body+brand*veins*.3+hot*pow(max(veins-.45,0.),2.)*.18;                  // veines + coeur blanc
    // masse à droite qui s'étale au chargement puis dérive lentement
    float g=smoothstep(0.,14.,t-20.);
    vec2 a=gl_FragCoord.xy/r.y, R=vec2(r.x/r.y,1.);
    vec2 c1=R*vec2(.78+.05*sin(T*1.4),.5+.1*sin(T*1.1));
    float rad=mix(.08,1.05,g);
    float m=smoothstep(rad,rad*.1,length((a-c1)*vec2(.85,1.))+(f-.5)*.5);
    m*=smoothstep(.05,.55,a.x/R.x);                    // le côté gauche reste noir
    gl_FragColor=vec4(mix(dark,c,m),1.);
  }`;
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't');
  const fit = () => { const k = .5;                    // demi-résolution : fluide et léger (le flou ne se voit pas)
    cv.width = Math.max(2, hero.clientWidth * k | 0); cv.height = Math.max(2, hero.clientHeight * k | 0);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uR, cv.width, cv.height); };
  let visible = true, t0 = performance.now();
  const draw = now => { gl.uniform1f(uT, (reduce ? 40 : (now - t0) / 1000) + 20); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const tick = now => { if (visible) draw(now); if (!reduce) requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  addEventListener('resize', () => { fit(); draw(performance.now()); });
  fit(); draw(performance.now()); cv.classList.add('on');
  if (!reduce) requestAnimationFrame(tick);
})();

/* ---------- Menu mobile ---------- */
const links = document.getElementById('links'), burger = document.getElementById('burger');
const setMenu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? '×' : '☰'; };
burger.onclick = () => setMenu(!links.classList.contains('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Formulaire de devis → WhatsApp ---------- */
document.getElementById('quoteForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Bonjour Rodrigue, je souhaite un devis.\n\n` +
    `• Nom : ${f.get('name')}\n` +
    (f.get('activity') ? `• Activité : ${f.get('activity')}\n` : '') +
    `• Projet : ${f.get('type')}\n• Délai : ${f.get('delay')}\n` +
    (f.get('msg') ? `\n${f.get('msg')}` : '');
  window.open(wa(msg), '_blank', 'noopener');
});

/* ---------- Quatre étapes : l'illustration change au fil du scroll ---------- */
(() => {
  const box = document.getElementById('stepTabs');
  if (!box) return;
  const steps = [...box.querySelectorAll('.sx-step')];
  const vis = [...box.querySelectorAll('.sx-v')];
  let cur = 0;
  const set = i => {
    if (i === cur) return;
    cur = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    vis.forEach((v, k) => { v.classList.toggle('on', k === i); v.classList.toggle('past', k < i); });
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) set(+e.target.dataset.i); }),
    { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => io.observe(s));
})();

/* ---------- FAQ en discussion : on clique une question, Rodrigue « écrit » puis répond ---------- */
(() => {
  const faq = document.querySelector('#faq .faq');
  if (!faq) return;
  const qa = [...faq.querySelectorAll('details')].map(d => {
    const s = d.querySelector('summary').cloneNode(true);
    s.querySelector('span')?.remove();
    return { q: s.textContent.trim(), a: d.querySelector('p').innerHTML };
  });
  const photo = 'https://d1yei2z3i6k35z.cloudfront.net/12037771/6a9a18e452ac83.16836465_Photo-portfolio.png';
  const box = document.createElement('div');
  box.className = 'chat rv';
  box.innerHTML = `
    <div class="chat-top">
      <span class="chat-av"><img src="${photo}" alt=""><b></b></span>
      <div><strong>Rodrigue</strong><small>Fondateur · Funnel Prime</small></div><span class="chat-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div class="chat-log" aria-live="polite"></div>`;
  faq.replaceWith(box);
  box.classList.add('in');
  const log = box.querySelector('.chat-log');
  const chips = document.createElement('div');
  chips.className = 'chat-chips';
  const bubble = (who, html) => {
    const m = document.createElement('div');
    m.className = 'msg ' + who;
    m.innerHTML = who === 'me' ? `<span class="m-av"><img src="${photo}" alt=""></span><div class="m-b">${html}</div>` : `<div class="m-b">${html}</div>`;
    log.insertBefore(m, chips.parentNode === log ? chips : null);
    log.scrollTo({ top: log.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
    return m;
  };
  const scrollEnd = () => log.scrollTo({ top: log.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  let busy = false;
  const ask = (i, instant) => {
    if (busy) return;
    busy = true;
    chips.querySelector(`[data-q="${i}"]`)?.remove();
    chips.classList.add('wait');
    bubble('you', qa[i].q);
    const done = () => { bubble('me', qa[i].a); busy = false; chips.classList.remove('wait'); if (!chips.children.length) { chips.remove(); bubble('me', 'Une autre question ? Écrivez-moi directement sur WhatsApp ou Messenger 👋'); } scrollEnd(); };
    if (instant || reduce) return done();
    const t = bubble('me', '<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(() => { t.remove(); done(); }, 900);
  };
  qa.forEach((x, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.q = i; b.textContent = x.q;
    b.onclick = () => ask(i);
    chips.appendChild(b);
  });
  log.appendChild(chips);
  ask(0, true);
})();

/* ---------- Méthode : frise verticale, la ligne se remplit au scroll et allume chaque étape ---------- */
(() => {
  const tl = document.getElementById('timeline');
  if (!tl) return;
  const fill = document.getElementById('tlFill');
  const items = [...tl.querySelectorAll('.tl-i')];
  const upd = () => {
    const r = tl.getBoundingClientRect(), mark = innerHeight * .6;
    const f = Math.min(1, Math.max(0, (mark - r.top) / r.height));
    fill.style.transform = `scaleY(${f})`;
    items.forEach(it => { const d = it.querySelector('.tl-dot').getBoundingClientRect(); it.classList.toggle('lit', d.top + d.height / 2 <= mark); });
  };
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
