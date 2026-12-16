/* ============================================================
   LAGENE I IF SKARP
   Slik oppdaterer du et lag:
   - bilde:   legg lagbildet i media/lag/ og skriv filnavnet, f.eks. "gutter-2015.webp"
   - kontakt: [{ rolle: "Trener", navn: "Ola Nordmann", tlf: "900 00 000", epost: "ola@eksempel.no" }]
   - trening: f.eks. "Man og ons 17:00–18:30, Skarpmarka"
   ============================================================ */
var LAG = [
  { gruppe: "senior", navn: "Herre A",          info: "3. divisjon", bilde: "../alag-1200.webp?v=2",  link: "https://www.ifskarp.no/next/profile/1100246118/if-skarp-herre-a" },
  { gruppe: "senior", navn: "Damer A",          info: "Seniorlag",    link: "https://www.ifskarp.no/next/profile/1100246076/if-skarp-damer-a" },
  { gruppe: "senior", navn: "Herre B",          info: "Seniorlag",    link: "https://www.ifskarp.no/next/profile/1100246072/if-skarp-herre-b" },

  { gruppe: "ungdom", navn: "Gutter 2010",      link: "https://www.ifskarp.no/next/profile/1103711684/if-skarp-gutter-2010" },
  { gruppe: "ungdom", navn: "Gutter 2011",      link: "https://www.ifskarp.no/next/profile/1100246130/skarp-gutter-2011" },
  { gruppe: "ungdom", navn: "Gutter 2012",      link: "https://www.ifskarp.no/next/profile/1103711688/if-skarp-gutter-2012" },
  { gruppe: "ungdom", navn: "Jenter 2012",      link: "https://www.ifskarp.no/next/profile/1102606898/skarp-jenter-2012" },
  { gruppe: "ungdom", navn: "Gutter 2013/2014", link: "https://www.ifskarp.no/next/profile/1102994170/if-skarp-gutter-20132014" },

  { gruppe: "barn",   navn: "Gutter 2015",      link: "https://www.ifskarp.no/next/profile/1103711685/if-skarp-gutter-2015" },
  { gruppe: "barn",   navn: "Gutter 2016",      link: "https://www.ifskarp.no/next/profile/1103940372/skarp-gutter2016" },
  { gruppe: "barn",   navn: "Jenter 2016/2017", link: "https://www.ifskarp.no/next/profile/1103900583/if-skarp-jenter-20162017" },
  { gruppe: "barn",   navn: "Gutter 2017",      link: "https://www.ifskarp.no/next/profile/1103900584/if-skarp-gutter-2017" },
  { gruppe: "barn",   navn: "Gutter 2018",      link: "https://www.ifskarp.no/next/profile/1103873833/if-skarp-gutter-2018" },
  { gruppe: "barn",   navn: "Jenter 2018",      link: "https://www.ifskarp.no/next/profile/1103940373/if-skarp-jenter-2018" },
  { gruppe: "barn",   navn: "Gutter 2019",      link: "https://www.ifskarp.no/next/profile/1103711687/if-skarp-gutter-2019" },
  { gruppe: "barn",   navn: "MIX 2020",         link: "https://www.ifskarp.no/next/profile/1103987678/if-skarp-mix-2020" }
];

var GRUPPER = [
  { id: "senior", tittel: "Seniorlag",  tekst: "A-lagene og B-laget – klubbens flaggskip på Skarpmarka." },
  { id: "ungdom", tittel: "Ungdomslag", tekst: "Født 2010–2014. Seriespill, cuper og utvikling i trygge rammer." },
  { id: "barn",   tittel: "Barnelag",   tekst: "Født 2015–2020. Mestring, vennskap og masse ballkontakt." }
];

(function () {
  var plass = ["p3.webp", "p1.webp", "p4.webp", "p2.webp", "p5.webp", "p6.webp"];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function kort(l, i) {
    var m = l.navn.match(/^(\D+?)\s*([\d\/]+)$/);
    var tittel = m ? '<small>' + esc(m[1]) + '</small><b>' + esc(m[2]) + '</b>' : '<small>IF Skarp</small><b>' + esc(l.navn) + '</b>';
    var img = l.bilde ? "media/lag/" + l.bilde : "media/lag/" + plass[i % plass.length] + "?v=2";
    var kontakt = (l.kontakt || []).map(function (k) {
      return '<li><span>' + esc(k.rolle || "Kontakt") + '</span>' + esc(k.navn) +
        (k.tlf ? ' · <a href="tel:' + esc(k.tlf.replace(/\s/g, "")) + '">' + esc(k.tlf) + '</a>' : '') +
        (k.epost ? ' · <a href="mailto:' + esc(k.epost) + '">E-post</a>' : '') + '</li>';
    }).join("");
    return '<article class="lag' + (l.bilde ? '' : ' plass') + '">' +
      '<a class="lag-ph" href="' + esc(l.link) + '" aria-label="Lagside for ' + esc(l.navn) + '"><img src="' + img + '" alt="" loading="lazy"><span class="lag-t">' + tittel + '</span>' +
      (l.bilde ? '' : '<em class="lag-snart">Lagbilde kommer</em>') + '</a>' +
      '<div class="lag-bd">' +
        '<p class="lag-info">' + esc(l.info || (l.gruppe === "barn" ? "Barnefotball" : "Ungdomsfotball")) + '</p>' +
        (l.trening ? '<p class="lag-tr">' + esc(l.trening) + '</p>' : '') +
        (kontakt ? '<ul class="lag-k">' + kontakt + '</ul>' : '<p class="lag-k0">Kontaktinfo kommer</p>') +
        '<a class="lag-lnk" href="' + esc(l.link) + '">Besøk lagside <i>→</i></a>' +
      '</div></article>';
  }
  var html = "", n = 0;
  GRUPPER.forEach(function (g, gi) {
    var lag = LAG.filter(function (l) { return l.gruppe === g.id; });
    html += '<section class="lag-gr" id="' + g.id + '"><div class="wrap">' +
      '<header class="lag-gh"><span class="lag-nr">0' + (gi + 1) + '</span><div><h2>' + g.tittel + '</h2><p>' + g.tekst + '</p></div><span class="lag-ant">' + lag.length + ' lag</span></header>' +
      '<div class="lag-grid">' + lag.map(function (l) { return kort(l, n++); }).join("") + '</div></div></section>';
  });
  document.getElementById("lagliste").innerHTML = html;
})();
