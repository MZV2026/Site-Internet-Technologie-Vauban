/* Mes séquences en cours — dessins (icônes, motifs) et outils communs aux deux pages */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // icône de la séquence (trait, 64×64)
  const ICONES = {
    jeu: '<path d="M14 24h36a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8c-4 0-6-4-9-4H23c-3 0-5 4-9 4a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8z"/><path d="M18 31v10M13 36h10"/><circle cx="43" cy="33" r="2.2"/><circle cx="49" cy="38" r="2.2"/>',
    fusee: '<path d="M32 6c9 7 13 18 11 32H21C19 24 23 13 32 6z"/><circle cx="32" cy="24" r="5"/><path d="M21 38l-7 9 9-2M43 38l7 9-9-2M27 45l5 12 5-12"/>',
    goutte: '<path d="M32 6C24 19 16 28 16 39a16 16 0 0 0 32 0C48 28 40 19 32 6z"/><path d="M24 40a8 8 0 0 0 8 8"/>',
    musee: '<path d="M8 24 32 10l24 14M10 24h44M14 28v20M24 28v20M40 28v20M50 28v20M8 52h48M6 57h52"/>',
    engrenage: '<circle cx="32" cy="32" r="9"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7"/>',
    puce: '<rect x="16" y="16" width="32" height="32" rx="4"/><path d="M24 8v8M32 8v8M40 8v8M24 48v8M32 48v8M40 48v8M8 24h8M8 32h8M8 40h8M48 24h8M48 32h8M48 40h8"/>',
    robot: '<rect x="12" y="18" width="40" height="30" rx="7"/><path d="M32 18V9M27 9h10"/><circle cx="24" cy="31" r="5"/><circle cx="40" cy="31" r="5"/><path d="M25 42h14M6 26v14M58 26v14"/><circle cx="20" cy="54" r="4"/><circle cx="44" cy="54" r="4"/>'
  };
  const icone = (k, cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true">' + (ICONES[k] || ICONES.engrenage) + '</svg>';

  // motif de fond propre à chaque séquence (SVG en arrière-plan)
  function motif(k, a, b) {
    const W = "#ffffff";
    let svg;
    if (k === 'pixels') svg = "<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><rect width='8' height='8' fill='" + b + "' opacity='.3'/><rect x='24' y='16' width='8' height='8' fill='" + W + "' opacity='.18'/><rect x='40' y='32' width='8' height='8' fill='" + b + "' opacity='.3'/><rect x='8' y='40' width='8' height='8' fill='" + W + "' opacity='.12'/></svg>";
    else if (k === 'orbite') svg = "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><circle cx='60' cy='60' r='44' fill='none' stroke='" + W + "' stroke-opacity='.14' stroke-width='1.5'/><circle cx='104' cy='60' r='3' fill='" + b + "'/><circle cx='20' cy='22' r='1.4' fill='" + W + "' opacity='.7'/><circle cx='90' cy='100' r='1.2' fill='" + W + "' opacity='.6'/><circle cx='36' cy='96' r='1' fill='" + W + "' opacity='.5'/></svg>";
    else if (k === 'bulles') svg = "<svg xmlns='http://www.w3.org/2000/svg' width='90' height='90'><circle cx='20' cy='70' r='9' fill='none' stroke='" + W + "' stroke-opacity='.25' stroke-width='2'/><circle cx='62' cy='30' r='5' fill='none' stroke='" + b + "' stroke-opacity='.6' stroke-width='2'/><circle cx='75' cy='72' r='3' fill='" + W + "' opacity='.25'/></svg>";
    else if (k === 'musee') svg = "<svg xmlns='http://www.w3.org/2000/svg' width='70' height='70'><path d='M0 35h70M35 0v70' stroke='" + W + "' stroke-opacity='.08'/><rect x='27' y='27' width='16' height='16' fill='none' stroke='" + b + "' stroke-opacity='.45' stroke-width='1.5'/></svg>";
    else svg = "<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><path d='M0 20h30l10 10h40M20 80V50l10-10' fill='none' stroke='" + W + "' stroke-opacity='.16' stroke-width='2'/><circle cx='30' cy='40' r='3' fill='" + b + "'/></svg>";
    // encodé entièrement : utilisable dans un attribut style="…"
    return "url('data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, '%27') + "')";
  }

  // icône par type de ressource
  const TYPES = {
    fiche: ['Fiche', '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'],
    pdf: ['PDF', '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M9.5 16.5h1.5a1.5 1.5 0 0 0 0-3H9.5V18"/>'],
    page: ['Page web', '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>'],
    quiz: ['Quiz', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>'],
    logiciel: ['Logiciel', '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 9l-2 1.5L9 12M15 9l2 1.5-2 1.5"/>'],
    video: ['Vidéo', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>'],
    image: ['Image', '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'],
    doc: ['Document', '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>']
  };
  function ressource(r) {
    const t = TYPES[r.type] || TYPES.doc, ext = /^(https?:|\.\.\/(projet-jeu-video-4e|vaublocks)\/)/.test(r.href || ''), onglet = ext || r.type === 'fiche' || r.type === 'pdf';
    const ico = '<svg viewBox="0 0 24 24" aria-hidden="true">' + t[1] + '</svg>';
    if (!r.href || r.disponible === false) return '<li class="res off">' + ico + '<span><b>' + esc(r.titre) + '</b><small>' + t[0] + ' · bientôt disponible</small></span></li>';
    return '<li class="res"><a href="' + esc(r.href) + '"' + (onglet ? ' target="_blank" rel="noopener"' : '') + '>' + ico + '<span><b>' + esc(r.titre) + '</b><small>' + t[0] + (onglet ? ' · nouvel onglet' : '') + '</small></span><i aria-hidden="true">→</i></a></li>';
  }

  window.VBA = { esc, icone, motif, ressource, NIVEAUX: ['5e', '4e', '3e'] };
})();
