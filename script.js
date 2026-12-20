// Projets et filtres du portfolio.
// Les dépôts sont privés : une carte devient un lien seulement si `url` est renseigné.
(() => {
  const cats = { drone: 'DRONES & ROBOTIQUE', auto: 'MOTEUR & REVERSE', web: 'APPS WEB' };
  const catColor = { drone: '#FF7A1A', auto: '#5CD6C9', web: '#B7C6D2' };
  const projects = [
    { name: 'ihm-drone', cat: 'drone', year: '2026', desc: 'Interface de contrôle de drone construite avec Angular.', tags: ['Angular', 'TypeScript'] },
    { name: 'USVSimUnity', cat: 'drone', year: '2026', desc: 'Simulation de drone de surface (USV) sous Unity.', tags: ['C++', 'Unity'] },
    { name: 'ECU IAW48P2.3T', cat: 'auto', year: '2026', desc: 'Documentation et reverse engineering du calculateur Magneti Marelli d\u2019une Peugeot 206 S16.', tags: ['Reverse', 'ECU'] },
    { name: 'OBDTuneWeb', cat: 'auto', year: '2026', desc: 'Monitoring moteur KWP2000 dans le navigateur, via Web Serial ou USB natif Android.', tags: ['TypeScript', 'Web Serial'] },
    { name: 'LibKWPProtocol', cat: 'auto', year: '2022', desc: 'Bibliothèque C++ du protocole KWP2000, socle des outils OBDTune.', tags: ['C++', 'KWP2000'] },
    { name: 'Simulateur automobile 2DOF', cat: 'auto', year: 'Perso', desc: 'Siège de simulation sur deux axes (roulis et tangage) : structure métallique, moteur et potentiomètre, asservissement PID sous Arduino.', tags: ['C', 'Arduino', 'PID'] },
    { name: 'vraiOuFaux', cat: 'web', year: '2026', desc: 'Vérification en direct des débats politiques français, avec validation humaine de chaque verdict.', tags: ['Python', 'IA'] },
    { name: 'Kapi', cat: 'web', year: '2026', desc: 'Budget personnel et suivi de patrimoine, en application web locale.', tags: ['TypeScript'] },
    { name: 'Konfigo', cat: 'web', year: '2026', desc: 'Configurateur-chiffreur (CPQ) pour ouvrages en kit : un tracé et une gamme deviennent nomenclature et devis PDF en quelques minutes.', tags: ['Angular', 'NestJS', 'PostgreSQL'] }
  ];
  const filters = [['all', 'Tout'], ['drone', 'Drones'], ['auto', 'Moteur'], ['web', 'Web']];

  const grid = document.getElementById('projects');
  const bar = document.getElementById('filters');

  const el = (tag, props = {}, children = []) => {
    const n = Object.assign(document.createElement(tag), props);
    children.forEach((c) => n.append(c));
    return n;
  };

  function card(p) {
    const cat = el('span', { textContent: cats[p.cat] });
    cat.style.color = catColor[p.cat];
    return el(p.url ? 'a' : 'article', { className: 'card', ...(p.url ? { href: p.url } : {}) }, [
      el('div', { className: 'top mono' }, [cat, el('span', { textContent: p.year })]),
      el('h3', { textContent: p.name }),
      el('p', { textContent: p.desc }),
      el('div', { className: 'tags' }, p.tags.map((t) => el('span', { className: 'mono', textContent: t })))
    ]);
  }

  function render(current) {
    grid.replaceChildren(...projects.filter((p) => current === 'all' || p.cat === current).map(card));
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === current)));
  }

  bar.replaceChildren(...filters.map(([id, label]) => {
    const b = el('button', { type: 'button', className: 'filter mono', textContent: label });
    b.dataset.cat = id;
    b.addEventListener('click', () => render(id));
    return b;
  }));
  render('all');
})();
