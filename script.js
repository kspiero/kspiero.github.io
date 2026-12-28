// Projets et filtres du portfolio.
// Les dépôts sont privés : une carte devient un lien seulement si `url` est renseigné.
(() => {
  const cats = { drone: 'DRONES & ROBOTIQUE', auto: 'MOTEUR & REVERSE', web: 'APPS WEB' };
  const catColor = { drone: '#FF7A1A', auto: '#5CD6C9', web: '#B7C6D2' };
  const projects = [
    { name: 'usv-onboard', cat: 'drone', year: '2026', desc: 'Logiciel embarqué d\u2019une flottille d\u2019USV : guidage, évitement d\u2019obstacles selon les règles COLREG, perception lidar et radar, missions en arbre de comportement.', tags: ['C++20', 'ROS 2', 'Docker'] },
    { name: 'ihm-drone', cat: 'drone', year: '2026', desc: 'Station de contrôle au sol pour une flottille d\u2019USV, dans le navigateur : carte, commandes, alertes, missions, équipements et vidéo.', tags: ['Angular', 'TypeScript', 'ROS 2'] },
    { name: 'USVSimUnity', cat: 'drone', year: '2026', desc: 'Simulateur temps réel d\u2019USV : physique 6 degrés de liberté sur la houle, fonds marins, radar, lidar et caméras simulés. Visualisation sous Unity ou dans le navigateur.', tags: ['C++', 'Unity', 'gRPC', 'Python'] },
    { name: 'Cours USV', cat: 'drone', year: '2026', desc: 'Huit cours interactifs en français appliqués aux USV : automatisme, conception, radio, acoustique, optique, sonar, radar et évitement.', tags: ['HTML', 'Pédagogie'] },
    { name: 'GhostLine', cat: 'auto', year: '2026', desc: 'Calcul de la trajectoire la plus rapide sur un circuit ou une route, affichée sur photo aérienne IGN, avec débriefing des tours par virage.', tags: ['JavaScript', 'Python', 'GPX'] },
    { name: 'ECU IAW48P2.3T', cat: 'auto', year: '2026', desc: 'Documentation et reverse engineering du calculateur Magneti Marelli d\u2019une Peugeot 206 S16.', tags: ['Reverse', 'ECU'] },
    { name: 'OBDTuneWeb', cat: 'auto', year: '2026', desc: 'Diagnostic moteur dans le navigateur ou sur Android : OBD-II générique via ELM327, et monitoring et cartographie du calculateur IAW 48P2.3T en KWP2000.', tags: ['Angular', 'TypeScript', 'Web Serial'] },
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
