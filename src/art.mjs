// Ilustrações em SVG geradas no build: desenho em linha do hero, mapa da rede e ícones.

// ---------------------------------------------------------------- ícones ----
export const icon = {
  arrow: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  whatsapp: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.4 8.4 0 0 0-7.2 12.8L3.6 20.4l4.2-1.1A8.4 8.4 0 1 0 12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.5c-1.2 1.2-.6 3.200 1 4.800s3.600 2.200 4.800 1l-1.500-1.500-1 .5c-.8-.4-1.400-1-1.800-1.800l.5-1Z" fill="currentColor"/></svg>`,
  mail: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM3.5 7l8.500 6.500L20.500 7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  instagram: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16.6" cy="7.4" r="1" fill="currentColor"/></svg>`,
  menu: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  close: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  phone: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.8h3l1.5 4.300-2 1.400a11.500 11.500 0 0 0 5.400 5.400l1.400-2 4.300 1.500v3a1.800 1.800 0 0 1-1.900 1.800C10.700 18.700 5.300 13.300 4.800 5.700A1.800 1.800 0 0 1 6.600 3.800Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  pin: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
};

// Símbolo da SKJR, vetorizado a partir do brand book (o "S" de traços a 45°).
// Mesmo desenho do arquivo assets/img/logo-skjr.svg. Não modificar.
export const LOGO_PATH = 'M0 72.73L11.36 61.36L0 50L6.82 43.18L11.36 47.73L9.09 50L27.27 68.18L45.45 50L27.27 31.82L22.73 36.36L18.18 31.82L27.27 22.73L54.55 50L43.18 61.36L54.55 72.73L45.45 81.82L40.91 77.27L45.45 72.73L38.64 65.91L27.27 77.27L15.91 65.91L9.09 72.73L27.27 90.91L34.09 84.09L38.64 88.64L27.27 100Z'
  + 'M0 27.27L27.27 0L54.55 27.27L47.73 34.09L43.18 29.55L45.45 27.27L27.27 9.09L9.09 27.27L27.27 45.45L31.82 40.91L36.36 45.45L27.27 54.55Z';
export const mark = `<svg class="mark" viewBox="0 0 54.55 100" aria-hidden="true"><path fill="currentColor" d="${LOGO_PATH}"/></svg>`;

// ---------------------------------------------------- desenho em linha ----
// Belo Horizonte (Serra do Curral, Igrejinha da Pampulha, palmeiras e o
// Edifício Niemeyer da Praça da Liberdade) + os outros campi SKEMA: Lille,
// Grand Paris, Sophia Antipolis, Raleigh, Dubai, Suzhou/Nanjing e Stellenbosch.
export const SKYLINE_W = 2000;
export function skyline(label, cities) {
  let n = 0;
  // cada traço se desenha da esquerda para a direita
  // --d: atraso no desktop (da esquerda para a direita); --j: pequeno atraso
  // quando a cidade é desenhada ao aparecer na tela (celular); data-x: posição.
  const p = (d, x, cls = '') => {
    const k = n++ % 3;
    return `<path class="draw ${cls}" pathLength="1" data-x="${x}" style="--d:${(0.25 + (x / SKYLINE_W) * 1.8 + k * 0.04).toFixed(2)}s;--j:${(k * 0.14).toFixed(2)}s" d="${d}"/>`;
  };
  const palm = (x, top, s = 1, trunk = true) => {
    const f = [
      'Q-18 -22 -40 -6', 'Q-12 -34 -32 -32', 'Q-2 -38 -6 -48',
      'Q12 -34 32 -32', 'Q18 -22 40 -6', 'Q-20 -2 -34 18', 'Q20 -2 34 18',
    ].map(q => {
      const m = q.match(/-?\d+/g).map(Number);
      return `M${x} ${top}Q${x + m[0] * s} ${top + m[1] * s} ${x + m[2] * s} ${top + m[3] * s}`;
    }).join('');
    return (trunk ? p(`M${x} 300V${top}`, x) : '') + p(f, x);
  };
  // pagode: cada andar = [base y, meia largura]; beirais com as pontas viradas para cima
  const pagoda = (cx, tiers) => tiers.map(([y, hw], i) => {
    const top = i + 1 < tiers.length ? tiers[i + 1][0] : y - 14;
    const walls = `M${cx - hw + 6} ${y}V${top + 6}M${cx + hw - 6} ${y}V${top + 6}`;
    const eave = `M${cx - hw - 8} ${top + 1}Q${cx - hw} ${top + 8} ${cx - hw + 6} ${top + 6}H${cx + hw - 6}Q${cx + hw} ${top + 8} ${cx + hw + 8} ${top + 1}`;
    return p(walls + eave, cx, i ? 'is-fine' : '');
  }).join('');
  const hlines = (x1, x2, y1, y2, step) => {
    let d = '';
    for (let y = y1; y <= y2; y += step) d += `M${x1} ${y}H${x2}`;
    return d;
  };

  const art = [
    // Serra do Curral
    p('M0 236L46 212L92 178L128 160L168 168L214 128L262 148L304 116L352 140L402 130L452 164L498 154L556 192L610 216L668 198L720 224L800 244', 200, 'is-far'),
    // Igrejinha da Pampulha: abóbadas
    p('M150 300Q178 222 206 300Q268 40 330 300Q358 222 386 300Q414 222 442 300', 290, 'is-solid'),
    `<g clip-path="url(#vault)">${p(hlines(206, 330, 190, 290, 20) + 'M240 170V300M268 170V300M296 170V300', 268, 'is-fine')}</g>`,
    // marquise e campanário
    p('M438 284L486 262', 460),
    p('M486 300L478 152H510L502 300', 494, 'is-solid'),
    p('M480 176H508M482 200H506M494 152V128M486 137H502', 494, 'is-fine'),
    // Lagoa da Pampulha
    p('M120 316q10 -6 20 0t20 0t20 0t20 0M300 322q10 -6 20 0t20 0t20 0', 250, 'is-fine'),
    // palmeiras imperiais da Praça da Liberdade
    palm(572, 176), palm(616, 158), palm(660, 182),
    // Edifício Niemeyer
    p('M704 300V170Q704 150 724 150H776Q796 150 796 170V300', 750, 'is-solid'),
    p(hlines(704, 796, 166, 286, 12), 750, 'is-fine'),

    // Lille: beffroi e casas flamengas
    p('M902 300V152H926V300M906 152V118H922V152M904 118H924L914 82Z', 914, 'is-solid'),
    p('M914 82V66', 914, 'is-fine'),
    `<circle class="draw is-fine" pathLength="1" data-x="914" style="--d:1.12s;--j:.3s" cx="914" cy="172" r="6"/>`,
    p('M934 300V238h7v-9h7v-9h7v-9h7v9h7v9h7v9h7V300', 958, 'is-solid'),
    p('M983 300V248h6v-8h6v-8h6v-8h6v8h6v8h6v8h6V300', 1004, 'is-solid'),
    // Paris: torre Eiffel
    p('M1052 300Q1084 252 1089 130L1092 84L1095 130Q1100 252 1132 300', 1092),
    p('M1066 300Q1092 258 1118 300M1073 252H1111M1082 205H1102M1092 84V66', 1092, 'is-fine'),
    // Sophia Antipolis (Côte d'Azur): colina, palmeira, sol e veleiro
    p('M1156 300Q1222 230 1296 300', 1226, 'is-far'),
    p('M1186 300Q1182 268 1188 240', 1186), palm(1188, 240, 0.62, false),
    `<circle class="draw is-fine" pathLength="1" data-x="1262" style="--d:1.42s;--j:.3s" cx="1262" cy="206" r="13"/>`,
    p('M1236 290H1270L1264 300H1242ZM1253 290V254M1253 258L1268 286H1253', 1253),
    p('M1278 314q8 -5 16 0t16 0', 1290, 'is-fine'),
    // Raleigh: centro e um carvalho (City of Oaks)
    p('M1312 300V248H1332V300', 1322, 'is-solid'),
    p('M1336 300V198L1351 174L1366 198V300', 1351, 'is-solid'),
    p('M1351 174V152M1346 208V292M1356 208V292', 1351, 'is-fine'),
    p('M1372 300V224H1402V300M1378 224V214H1396V224', 1387, 'is-solid'),
    p('M1430 300V270M1412 270C1398 268 1396 250 1408 246C1406 232 1422 224 1432 232C1442 224 1458 232 1454 246C1466 252 1462 270 1448 270Z', 1432),
    // Dubai: Burj Khalifa e Burj Al Arab
    p('M1486 300V236H1491V188H1495V144H1498V100H1501V56L1504 22L1507 56V100H1510V144H1513V188H1517V236H1522V300', 1504, 'is-solid'),
    p('M1548 300V194Q1598 222 1592 300', 1570, 'is-solid'),
    p('M1548 226H1574M1548 250H1586M1548 274H1591', 1570, 'is-fine'),
    // Suzhou e Nanjing: pagode de sete andares e uma ponte em arco sobre o canal
    pagoda(1690, [[300, 34], [266, 30], [238, 27], [213, 24], [191, 21], [171, 18], [153, 15], [137, 12]]),
    p('M1690 137V104M1684 118H1696M1686 110H1694', 1690, 'is-fine'),
    p('M1744 300Q1786 252 1828 300', 1786, 'is-solid'),
    p('M1762 300Q1786 272 1810 300M1752 288H1820', 1786, 'is-fine'),
    p('M1736 314q8 -5 16 0t16 0t16 0M1800 320q8 -5 16 0t16 0', 1786, 'is-fine'),
    // Stellenbosch: montanhas e uma casa em estilo Cape Dutch
    p('M1846 300L1874 248L1898 262L1930 206L1958 240L1980 228L2000 244', 1925, 'is-far'),
    p('M1866 300V262H1962V300M1866 262L1878 248H1950L1962 262', 1914, 'is-solid'),
    p('M1900 262V246Q1903 236 1914 232Q1925 236 1928 246V262', 1914, 'is-solid'),
    p('M1910 300V282H1918V300M1878 270h10v12h-10zM1940 270h10v12h-10z', 1914, 'is-fine'),
    // chão
    p(`M0 300H${SKYLINE_W}`, 0, 'is-ground'),
  ].join('');

  const names = [[470, cities.bh], [958, cities.lille], [1092, cities.paris], [1226, cities.sophia], [1386, cities.raleigh],
    [1540, cities.dubai], [1745, cities.china], [1914, cities.stellenbosch]]
    .map(([x, c]) => `<text x="${x}" y="340" text-anchor="middle">${c}</text>`).join('');

  return `<svg class="skyline" viewBox="0 0 ${SKYLINE_W} 360" role="img" aria-label="${label}">
<defs><clipPath id="vault"><path d="M206 300Q268 40 330 300Z"/></clipPath></defs>
<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${art}</g>
<g class="skyline__names">${names}</g></svg>`;
}

// ------------------------------------------------------------- mapa ----
// Continentes simplificados (lon, lat). Suficiente para um mapa pontilhado.
const LAND = [
  // América do Norte e Central
  [[-130,55],[-125,48],[-124,40],[-117,32.5],[-110,23],[-105,20],[-97,16],[-92,15],[-87,13],[-83,8.5],[-79.5,9],[-77,8],[-83,10],[-83.5,15],[-87,16],[-88,21],[-90,21],[-91,18.5],[-97,20],[-97.5,25],[-94,29.5],[-90,29.5],[-85,30],[-83,28],[-81.5,25.5],[-80,27],[-81,31],[-76,35],[-75.5,37.5],[-74,40.5],[-70,42],[-67,45],[-64,45],[-60,46],[-65,49],[-58,51.5],[-56,53],[-61,56.5],[-64.5,60],[-70,62],[-78,62],[-77,56],[-80,51.5],[-85,55.5],[-93,58.5],[-94,62],[-88,64],[-95,75],[-130,75]],
  // Groenlândia
  [[-45,60],[-52,65],[-55,70],[-60,76],[-20,76],[-22,70],[-33,67],[-41,63]],
  // América do Sul
  [[-77,8],[-72,12],[-68,11.5],[-62,10.5],[-57,6],[-51,4],[-50,0],[-44,-2.5],[-37,-5],[-35,-8],[-39,-15],[-41,-22],[-48,-25.5],[-48.5,-28],[-53,-34],[-58,-34.5],[-57,-38],[-62,-39],[-65,-41],[-65,-45],[-68,-50],[-69,-52.5],[-72,-53.5],[-75,-50],[-73,-42],[-73.5,-37],[-71.5,-30],[-70,-18],[-76,-14],[-81,-6],[-80,-2.5],[-80,1],[-77.5,4],[-77.5,7]],
  // África
  [[-6,35.8],[-10,31],[-17,21],[-17.5,14.7],[-15,11],[-11,7],[-8,4.5],[-4,5],[2,6.2],[5,4.3],[9,4],[9.5,1],[9,-1],[12,-5],[13.5,-9],[12,-17],[14.5,-22.5],[16.5,-28.5],[18.5,-34],[20,-34.8],[25.5,-34],[30.5,-30.5],[32.5,-26],[35.5,-23],[35,-20],[40.5,-15.5],[40,-10.5],[39,-6],[41.5,-2],[48,5],[51,11.8],[44,10.5],[43,12.5],[39.5,15.5],[37,21],[34,27.5],[32.5,30],[32,31.3],[25,31.7],[20,30.8],[15,32.3],[10,33.8],[10.5,37],[3,36.8],[-2,35.2]],
  // Madagascar
  [[49.3,-12],[50.3,-15.5],[47.5,-24.5],[45,-25.3],[43.5,-22],[44.5,-16]],
  // Europa e Ásia (até 84°E)
  [[-9,43],[-9.5,38.7],[-8.8,37],[-6,36.2],[-2,36.8],[0,38.7],[3,42],[4,43.4],[7.5,43.8],[9,44.3],[10.5,43],[12.5,41.5],[15.6,38],[16.5,38.5],[17,40.5],[18.5,40.2],[16,41.8],[13.5,43.6],[12.3,45.3],[13.7,45.6],[15,44.2],[19.3,41.8],[21,38.5],[22.7,36.5],[24,38],[23,40.3],[26,40.8],[26.3,40],[26.5,38.5],[27.5,37],[30.5,36.3],[36,36.5],[35.8,34.5],[35,32],[34.3,31.2],[35,28],[37.5,24],[39,21],[42.5,16.5],[43.5,12.7],[45,12.8],[52,16.5],[55,17.5],[58.5,20.5],[59.8,22.5],[56.5,24.5],[56.3,26.2],[54.5,24.3],[51.5,24.5],[51.5,26],[50,26.5],[48,29.5],[50,30],[51,28],[54,26.7],[56.5,27],[57.5,25.5],[61.5,25.2],[66.5,25.3],[68,23.7],[70,21],[72.7,21],[72.8,19],[74,14.5],[76.5,9],[77.5,8],[80,10],[80,15],[84,18.5],[87,21.5],[90,22],[92,21],[94,18],[94.5,16],[97.5,16.5],[98,10],[98.5,8],[100,4],[101,2.5],[103.5,1.3],[104.2,1.5],[103.5,4],[103,5.5],[102,6.5],[100.5,7],[100,9],[99.5,12],[100.5,13.5],[102,12.5],[103,11],[105,8.6],[106.5,10],[109,11.5],[109.2,13.5],[108.5,16],[106.5,18],[106,20],[107.5,21.5],[110,21],[111,21.5],[114,22.3],[117,23.5],[119.5,25.5],[120,27],[121.5,28.5],[122,30],[121,31],[121.8,31.8],[120.5,33],[119.5,35],[120.5,36.5],[122.5,37],[121,37.8],[118.5,38],[118,39],[119.5,39.8],[121,40.8],[122,40.5],[121.2,39],[122.5,39.5],[124.5,39.8],[126,37.6],[126.5,35],[127.5,34.5],[129.4,35.3],[129.5,36.8],[128.5,38.5],[127.5,39.5],[129.5,41],[130.7,42.3],[132,43],[133.5,42.8],[135.5,43.8],[137.5,45.5],[140,48],[140.5,51],[141.5,53.3],[139,54.2],[137,54],[135.2,54.7],[137.5,56.5],[140.5,58],[143,59.3],[152,59],[155,59.3],[160,61.8],[165,62],[170,64],[180,65.5],[180,75],[84,75],[60,70],[44,67],[40,65.5],[33,69.5],[28,71],[22,70],[15,68],[12,65.5],[5,62],[5,58.5],[7.5,58],[11,59],[12.8,55.6],[14.5,56],[16.5,57],[18.5,60],[17.5,62],[21,64.5],[24,65.8],[25.5,65],[21.5,62.5],[21.5,60.5],[25,60],[30,60],[28,59.5],[23.5,59.3],[24,57.5],[21,57],[21,55],[19,54.4],[14,54],[11,54],[9.8,55],[10.5,57.5],[8.2,57],[8.5,55],[8.8,54],[7,53.5],[4.5,52.5],[3.5,51.3],[1.7,51],[1.5,50],[-1.5,49.7],[-1.5,48.6],[-4.7,48.4],[-2.5,47.3],[-1.2,46],[-1.5,43.5]],
  // mares interiores (furos): Negro e Cáspio
  [[28,41.5],[28.5,43.5],[30.5,46],[33.5,46],[37,45.2],[39,47],[41.5,42],[36,41.2],[31.5,41.2]],
  [[47.5,45],[51,46.8],[53,45],[52.5,41],[54,39],[53.8,37],[50,37.3],[49,40.5],[47.5,43]],
  // Ilhas Britânicas e Islândia
  [[-5.5,50],[1.3,51.2],[1.7,52.8],[0,53.5],[-1.5,55],[-2,57.5],[-3.5,58.6],[-5,58.5],[-6,56.5],[-5,54.8],[-3,54],[-4.5,53.2],[-5,51.8],[-3,51.4]],
  [[-6,52.2],[-10,51.8],[-10,54.2],[-8,55.3],[-6,55],[-6,53.5]],
  [[-24,65.5],[-22,64],[-18,63.4],[-14,64.5],[-14.5,66],[-18,66.5],[-22,66.3]],
  // Ásia e Oceania: Sri Lanka, Sumatra, Java, Bornéu, Celebes, Nova Guiné,
  // Filipinas, Taiwan, Hainan, Japão, Sacalina, Austrália e Tasmânia
  [[79.8,9.8],[81.9,7.4],[81.2,6.1],[80,6.1],[79.8,8]],
  [[95.3,5.6],[97.5,5.2],[100.4,2.2],[104,-1],[106,-3],[105.9,-5.8],[104.5,-5.9],[102.3,-4],[100.3,-1],[98.6,1.7],[96.5,3.7]],
  [[105.2,-6.8],[106,-5.9],[108.3,-6.2],[110.4,-6.9],[112.6,-6.9],[114.6,-7.7],[114.5,-8.7],[111,-8.2],[108,-7.8],[106.4,-7.4]],
  [[109,1.5],[109.6,2],[111.2,2.6],[113,3.2],[114.6,4.6],[116,6],[117.2,7],[119.2,5.3],[118,4.3],[117.6,3],[118.2,1],[117.5,0],[116.6,-1.5],[116.2,-3.6],[114.7,-4],[113,-3.2],[111,-3],[110.2,-1.7],[109.1,-0.4]],
  [[120,0.8],[123,1],[125,1.5],[121.5,-0.8],[123.3,-0.9],[121.3,-1.9],[122.5,-4.7],[121.5,-4.5],[120.4,-5.6],[119.4,-5.4],[119.5,-3.5],[118.8,-2.6],[119.8,-0.2]],
  [[131,-0.9],[134.2,-0.8],[135,-3.3],[138,-1.6],[141,-2.6],[144.5,-3.8],[147.5,-6],[147.3,-8],[150,-10.3],[146,-8.4],[143.4,-9.1],[142.5,-9.4],[141,-9.1],[139,-8.1],[138,-8.4],[137.5,-6],[134.5,-4],[132,-2.8]],
  [[120.6,18.5],[122.3,18.4],[122.2,16.3],[121.6,15],[124,13.8],[123.9,12.6],[122,13.6],[120.6,14.2],[119.9,16]],
  [[121.9,7.2],[123.5,8],[125.4,9.6],[126.6,7.3],[126.2,6.3],[125,5.6],[124,6.5],[122.2,6.9]],
  [[120.1,23],[121,25.2],[121.9,25],[121.5,23],[120.8,22]],
  [[108.6,19.2],[110.4,20.1],[111,19.6],[110,18.3],[108.7,18.5]],
  [[129.7,33.2],[130.9,31.1],[131.5,32.5],[132,33.8],[133.5,33.5],[134.8,33.8],[135.3,34.6],[136.8,34.4],[137.4,34.7],[139,34.6],[139.9,35.1],[140.9,35.8],[140.9,37.8],[141.5,39.5],[141.4,41.4],[140.1,40.8],[139.9,39.7],[139.4,38.3],[138.4,37.3],[136.8,37.2],[136.7,36.3],[135.4,35.6],[132.6,35.5],[131,34.4],[130.3,33.6]],
  [[140,41.5],[141,41.8],[143.3,42],[145.8,43.3],[145,44.2],[142,45.4],[141.2,43.2],[140,42.6]],
  [[142,46],[143.5,46.6],[143,49.3],[144.5,49],[143.2,52.6],[142.8,54.3],[142.1,53],[142.1,50]],
  [[113.5,-22],[114.2,-26],[115,-30],[115,-33.6],[116.5,-35],[118,-35],[121.5,-33.9],[124,-33],[126,-32.3],[129,-31.6],[131.2,-31.5],[134,-32.6],[135.7,-34.8],[137.6,-35.6],[138.5,-34.6],[140,-37.8],[142,-38.4],[144.5,-38.3],[146.3,-39.1],[148.2,-37.8],[150,-37.4],[150.8,-34.8],[152.5,-32],[153.6,-28.5],[153,-25.5],[151.2,-23.6],[149.2,-21.5],[146.3,-19],[145.4,-15.5],[144.6,-14.2],[143.5,-12.7],[142.5,-10.7],[141.6,-12.8],[141.5,-16.5],[140.6,-17.4],[139.3,-17.3],[137,-15.9],[135.5,-14.6],[136.8,-12.2],[134.4,-12],[132.6,-11.5],[131,-12.2],[129.4,-14.9],[127.5,-14],[125.8,-14.5],[124.2,-16.3],[122.3,-17.5],[121,-19.5],[118.8,-20.3],[116.8,-20.6],[114.6,-21.8]],
  [[144.6,-40.7],[148.3,-40.9],[148.2,-42.2],[146.9,-43.6],[145.4,-42.6]],
  // Cuba e Hispaniola
  [[-85,22],[-80,23],[-74.5,20.2],[-77.5,19.8],[-82,22]],
  [[-74.3,19.8],[-70,19.8],[-68.5,18.5],[-71.5,17.8],[-74.3,18.5]],
];

const W = 1000, H = 500, LON0 = -128, LON1 = 156, LAT0 = -42, LAT1 = 68;
const px = lon => ((lon - LON0) / (LON1 - LON0)) * W;
const py = lat => ((LAT1 - lat) / (LAT1 - LAT0)) * H;

function inLand(lon, lat) {
  let inside = false;
  for (const poly of LAND) {
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

export function worldMap(antennas, lang, label) {
  // pontilhado
  const STEP = 9;
  let dots = '';
  for (let y = STEP / 2; y < H; y += STEP) {
    for (let x = STEP / 2; x < W; x += STEP) {
      const lon = LON0 + (x / W) * (LON1 - LON0), lat = LAT1 - (y / H) * (LAT1 - LAT0);
      if (inLand(lon, lat)) dots += `M${x} ${y}h0`;
    }
  }
  const home = antennas.find(a => a.home);
  const hx = px(home.lon), hy = py(home.lat);
  const arcs = antennas.filter(a => !a.home).map((a, i) => {
    const x = px(a.lon), y = py(a.lat);
    const mx = (hx + x) / 2, my = (hy + y) / 2;
    const len = Math.hypot(x - hx, y - hy);
    const cx = mx, cy = my - len * 0.24;            // arco curvado para cima
    const d = `M${hx.toFixed(1)} ${hy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    return `<path class="map__arc" data-arc="${a.id}" pathLength="1" style="--d:${(0.15 * i).toFixed(2)}s" d="${d}"/>`
      + `<path class="map__comet" pathLength="1" style="--c:${(1.6 + 0.9 * i).toFixed(2)}s" d="${d}"/>`;
  }).join('');
  const pins = antennas.map(a => {
    const x = px(a.lon).toFixed(1), y = py(a.lat).toFixed(1);
    const [lx, ly, anchor] = a.label;
    return `<g class="map__pin${a.home ? ' is-home' : ''}" data-antenna="${a.id}" transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="${a.city[lang]}, ${a.country[lang]}">
<circle class="map__hit" r="16"/><g class="map__dot"><circle class="map__ring" r="10"/><circle class="map__core" r="${a.home ? 6 : 4.5}"/></g>
<text class="map__name" x="${lx}" y="${ly}" text-anchor="${anchor}">${a.city[lang]}</text></g>`;
  }).join('');
  return `<svg class="map" viewBox="0 0 ${W} ${H}" role="group" aria-label="${label}">
<path class="map__land" d="${dots}"/>${arcs}${pins}</svg>`;
}
