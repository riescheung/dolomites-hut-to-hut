'use strict';

const trailStops = {
  braies: { name: 'Lago di Braies', english: 'Lake Braies', note: 'Trailhead at the north shore. Also signed Pragser Wildsee.', point: [46.69972, 12.08523] },
  forno: { name: 'Forcella Sora Forno', english: 'Sora Forno Pass', note: 'First high pass', point: [46.66760, 12.08320] },
  biella: { name: 'Rifugio Biella', english: 'Biella Mountain Hut', note: 'Lunch stop below Croda del Becco (Seekofel)', point: [46.66570, 12.08454] },
  sennes: { name: 'Rifugio Sennes', english: 'Sennes Mountain Hut', note: 'Plateau stop on the way to Fodara', point: [46.65353, 12.05950] },
  fodara: { name: 'Rifugio Fodara Vedla', english: 'Fodara Vedla Mountain Hut', note: 'Night 1 in the alpine hamlet', point: [46.63564, 12.06096] },
  pederu: { name: 'Rifugio Peder\u00fc', english: 'Peder\u00fc Mountain Hut', note: 'Lunch or water stop on the valley floor', point: [46.63891, 12.04169] },
  fanes: { name: 'Rifugio Fanes', english: 'Fanes Hut', note: 'Night 2', point: [46.61227, 12.01403] },
  lavarella: { name: 'Rifugio Lavarella', english: 'Lavarella Mountain Hut', point: [46.61123, 12.00699] },
  limo: { name: 'Passo di Limo', english: 'Limo Pass', note: 'Just before Lago di Limo (Lake Limo)', point: [46.60936, 12.01531] },
  forcella: { name: 'Forcella del Lago', english: 'Lake Pass', note: 'Steep descent on trail 20B', point: [46.55660, 12.00627] },
  lagolagazuoi: { name: 'Lago di Lagazuoi', english: 'Lake Lagazuoi', note: 'Lake below the pass', point: [46.55166, 12.00491] },
  lagazuoi: { name: 'Rifugio Lagazuoi', english: 'Lagazuoi Mountain Hut', point: [46.52785, 12.00796] },
  passlagazuoi: { name: 'Forcella Lagazuoi', english: 'Lagazuoi Saddle', note: 'Turn east below the summit hut', point: [46.53050, 12.01310] },
  travenanzes: { name: 'Forcella Travenanzes', english: 'Travenanzes Saddle', note: 'Exit toward Passo Falzarego (Falzarego Pass)', point: [46.53091, 12.01997] },
  bos: { name: 'Col dei Bos', english: 'Col dei Bos Saddle', note: 'Traverse below Tofana di Rozes', point: [46.53356, 12.03547] },
  dibona: { name: 'Rifugio Dibona', english: 'Angelo Dibona Mountain Hut', note: 'Night 3 below the Tofana cliffs', point: [46.53240, 12.06991] },
  vervei: { name: 'Vervei', english: 'SR48 road crossing', note: 'Cross the road with care', point: [46.52027, 12.09346] },
  pezie: { name: 'Pezi\u00e8 de Par\u00f9', english: 'Footbridge over Rio Costeana', note: 'Trail 434 starts the climb to Lago Federa (Lake Federa)', point: [46.51634, 12.09713] },
  croda: { name: 'Rifugio Croda da Lago', english: 'Croda da Lago Mountain Hut', note: 'Lago Federa (Lake Federa): our Day 4 stop and his Day 1 finish', point: [46.48652, 12.10574] },
  malga: { name: 'Malga Federa', english: 'Federa Mountain Lodge', note: 'Night 4 about 1 mi below Lago Federa (Lake Federa)', point: [46.48814, 12.11577] },
  torri: { name: 'Rifugio Scoiattoli', english: 'Scoiattoli Mountain Hut', point: [46.50809, 12.04661] },
  averau: { name: 'Rifugio Averau', english: 'Averau Mountain Hut', point: [46.49958, 12.04044] },
  ambrizzola: { name: 'Forcella Ambrizzola', english: 'Ambrizzola Pass', note: 'Turn south toward Monte Pelmo (Mount Pelmo)', point: [46.46881, 12.10769] },
  fiume: { name: 'Rifugio Citt\u00e0 di Fiume', english: 'Citt\u00e0 di Fiume Mountain Hut', note: 'Optional fifth hut night on the six-day plan', point: [46.43696, 12.12248] },
  staulanza: { name: 'Passo Staulanza', english: 'Staulanza Pass', note: 'Our Day 5 finish and his Day 2 overnight stop', point: [46.42106, 12.10433] }
};

// First hut in each group is the planned overnight stop. Alternatives are
// locations, not waypoints to splice into the walking lines.
const hutNights = [
  [
    {
      key: 'fodara', appeal: 'South Tyrolean cooking',
      stay: 'Two private rooms with their own bathrooms, dinner and breakfast. Finish Day 1 here instead of stopping about 1.4 mi earlier at Sennes.',
      url: 'https://www.fodara.it/en#q9ShPDKO'
    },
    {
      key: 'sennes', appeal: 'Open plateau',
      stay: 'Views across the Sennes plateau and a shorter first day than Fodara. Ask for availability on the revised dates. Breakfast is included, dinner is separate.',
      url: 'https://www.sennes.com/en/contact/'
    },
    {
      key: 'biella', appeal: 'Shortest first day',
      stay: 'Stop below Croda del Becco about an hour before Sennes. Expect shared rooms and bathrooms, and an extra hour of walking the next morning.',
      url: 'https://rifugiobiella.it/en/contact/'
    }
  ],
  [
    {
      key: 'fanes', appeal: 'Private bath option',
      stay: 'A Ladin dinner and a breakfast buffet. The planned split is a private bunk room for two and Col Bechei for one, both with private bathrooms.',
      url: 'https://www.rifugiofanes.com/en/booking'
    },
    {
      key: 'lavarella', appeal: 'Three-bed rooms and a brewery',
      stay: 'Stay on the same plateau with little change to the hike. Ask about a three-bed room. For dorms, add each bed separately in the booking form.',
      url: 'https://lavarella.it/en/book-online'
    }
  ],
  [
    {
      key: 'dibona', appeal: 'Below the Tofana cliffs',
      stay: 'Three bunks in the shared six-bed Scoiattolo room, with no option shown to block the other beds. The walk skips the Lagazuoi summit hut and traverses via Col dei Bos.',
      url: 'https://www.rifugiodibona.app/en'
    },
    {
      key: 'lagazuoi', appeal: 'Sunset at 9,000 ft',
      stay: 'A high terrace above layers of peaks. Switching to Lagazuoi moves the Tofana traverse to Day 4; recheck beds and the longer stage.',
      url: 'https://rifugiolagazuoi.com/EN/disponibilita.php#TabDisp'
    }
  ],
  [
    {
      key: 'malga', photo: 'croda', appeal: 'Private rooms below Lake Federa',
      stay: 'A twin for two and a double for single use, about 1 mi below the lake pictured here. Confirm Monday check-in and dinner before paying.',
      url: 'https://www.malgafedera.it/en/booking-now/'
    },
    {
      key: 'croda', appeal: 'Lakeside sunrise and sauna',
      stay: 'Dorms sleep 6, 9 or 15. Staying at the lake saves the walk down to Malga Federa and the climb back the following morning.',
      url: 'https://www.crodadalago.it/en/booking/'
    },
    {
      key: 'averau', appeal: 'Dinner on the saddle',
      stay: 'Local pasta and breakfast facing the peaks. This is on the route via Cinque Torri and Passo Giau instead of Lake Federa.',
      url: 'https://www.rifugioaverau.it/en/sleep/'
    },
    {
      key: 'torri', appeal: 'Front row at Cinque Torri', photo: 'cinque-torri',
      stay: 'Stop at the rock towers before the climb to Averau. This switches the last two days to the Cinque Torri and Passo Giau route.',
      url: 'https://www.rifugioscoiattoli.it/booking/eng/'
    }
  ]
];

// Trail 432 is walked downhill on Day 4 and retraced uphill on Day 5.
const federaSpur = [
  [46.48635,12.10568], [46.48543,12.10660], [46.48598,12.10739], [46.48528,12.10805],
  [46.48497,12.10911], [46.48427,12.11011], [46.48311,12.11087], [46.48324,12.11150],
  [46.48296,12.11203], [46.48304,12.11265], [46.48456,12.11330], [46.48454,12.11475],
  [46.48481,12.11557], [46.48672,12.11536], [46.48817,12.11600]
];

// Simplified from OSM's Alta Via 1 and signed trail relations.
const trailStages = [
  {
    color: '#255842',
    stops: ['braies', 'forno', 'biella', 'sennes', 'fodara'],
    line: [
      [46.69972,12.08523], [46.69697,12.08321], [46.69449,12.08340], [46.69114,12.08048],
      [46.68918,12.08160], [46.68914,12.08521], [46.68791,12.08520], [46.68523,12.08693],
      [46.68559,12.08725], [46.68507,12.08803], [46.68110,12.09190], [46.67820,12.09269],
      [46.67843,12.09457], [46.67802,12.09486], [46.67710,12.09385], [46.67579,12.09381],
      [46.67612,12.09200], [46.67577,12.09194], [46.67499,12.09262], [46.67471,12.09208],
      [46.67210,12.09263], [46.67012,12.09439], [46.66920,12.09329], [46.66928,12.09103],
      [46.67001,12.08935], [46.66974,12.08675], [46.66908,12.08620], [46.66852,12.08364],
      [46.66760,12.08320], [46.66575,12.08456], [46.66633,12.08122], [46.66620,12.07636],
      [46.66408,12.07184], [46.66285,12.07130], [46.66201,12.06758], [46.65997,12.06385],
      [46.65920,12.06068], [46.65774,12.05806], [46.65550,12.05825], [46.65405,12.05995],
      [46.65355,12.05959], [46.65251,12.05957], [46.65178,12.06068], [46.65024,12.06205],
      [46.64760,12.05979], [46.64671,12.06026], [46.64397,12.06045], [46.64241,12.06132],
      [46.64196,12.06085], [46.64041,12.06072], [46.63954,12.05932], [46.63876,12.05992],
      [46.63828,12.05973], [46.63784,12.05999], [46.63741,12.05967], [46.63622,12.06010],
      [46.63588,12.06078]
    ]
  },
  {
    color: '#245e86',
    stops: ['fodara', 'pederu', 'fanes'],
    line: [
      [46.63588,12.06078], [46.63622,12.06010],
      [46.63575,12.05874], [46.63625,12.05815], [46.63599,12.05550], [46.63870,12.05138],
      [46.63813,12.04784], [46.63888,12.04410], [46.63734,12.04471], [46.63765,12.04388],
      [46.63720,12.04364], [46.63767,12.04343], [46.63730,12.04316], [46.63782,12.04305],
      [46.63687,12.04282], [46.63823,12.04161], [46.63494,12.03987], [46.63183,12.04007],
      [46.63111,12.03905], [46.63014,12.03997], [46.62918,12.03935], [46.62830,12.04042],
      [46.62829,12.03823], [46.62672,12.03641], [46.62644,12.03499], [46.62364,12.03413],
      [46.62323,12.03214], [46.62035,12.02993], [46.61894,12.02557], [46.62083,12.01747],
      [46.62076,12.01317], [46.61922,12.01225], [46.61684,12.01359], [46.61346,12.01302],
      [46.61204,12.01421]
    ]
  },
  {
    color: '#974813',
    stops: ['fanes', 'limo', 'forcella', 'lagolagazuoi', 'passlagazuoi', 'travenanzes', 'bos', 'dibona'],
    line: [
      [46.61204,12.01421], [46.61117,12.01681], [46.61003,12.01506], [46.60936,12.01531],
      [46.60720,12.01724], [46.60720,12.01816], [46.60596,12.01980], [46.60362,12.02026],
      [46.60125,12.02246], [46.59895,12.02114], [46.59710,12.02247], [46.59311,12.02003],
      [46.58823,12.01492], [46.58589,12.00889], [46.58394,12.00691], [46.57679,12.00616],
      [46.57608,12.00540], [46.57452,12.00568], [46.57153,12.00839], [46.56963,12.00903],
      [46.56863,12.00783], [46.56454,12.00749], [46.56190,12.00660], [46.56129,12.00562],
      [46.55851,12.00652], [46.55660,12.00627], [46.55331,12.00420], [46.55196,12.00425],
      [46.54892,12.00680], [46.54790,12.00604], [46.54310,12.00840], [46.54119,12.00834],
      [46.53944,12.01093], [46.53589,12.01303], [46.53515,12.01140], [46.53363,12.01019],
      [46.53139,12.01060], [46.53050,12.01310], [46.53136,12.01815], [46.53090,12.01996],
      [46.53436,12.02840], [46.53445,12.03160], [46.53386,12.03505], [46.53327,12.03613],
      [46.53271,12.03625], [46.53240,12.03691], [46.53145,12.03732], [46.53166,12.03773],
      [46.53137,12.03900], [46.53107,12.03923], [46.53069,12.04192], [46.53086,12.04318],
      [46.53065,12.04338], [46.53144,12.04585], [46.53120,12.04738], [46.53198,12.04897],
      [46.53237,12.05197], [46.53274,12.05243], [46.53360,12.05552], [46.53435,12.05652],
      [46.53457,12.05736], [46.53583,12.05872], [46.53666,12.06060], [46.53725,12.06092],
      [46.53784,12.06221], [46.53931,12.06367], [46.53811,12.06587], [46.53806,12.06519],
      [46.53705,12.06683], [46.53703,12.06610], [46.53579,12.06805], [46.53568,12.06722],
      [46.53521,12.06785], [46.53499,12.06607], [46.53404,12.06714], [46.53386,12.06589],
      [46.53277,12.06770], [46.53329,12.06828], [46.53286,12.06889], [46.53321,12.06915],
      [46.53353,12.07030], [46.53291,12.07071], [46.53258,12.07020]
    ]
  },
  {
    color: '#645075',
    stops: ['dibona', 'vervei', 'pezie', 'croda', 'malga'],
    line: [
      [46.53258,12.07020], [46.53187,12.06974], [46.53072,12.06970], [46.53169,12.07126],
      [46.53176,12.07287], [46.53157,12.07343], [46.53115,12.07306], [46.53094,12.07338],
      [46.53097,12.07424], [46.53142,12.07433], [46.53113,12.07633], [46.53132,12.07810],
      [46.53075,12.07981], [46.52816,12.08146], [46.52849,12.08345], [46.52811,12.08331],
      [46.52754,12.08446], [46.52787,12.08508], [46.52778,12.08567], [46.52692,12.08702],
      [46.52602,12.08746], [46.52491,12.08857], [46.52400,12.09078], [46.52345,12.09115],
      [46.52336,12.09064], [46.52301,12.09135], [46.52296,12.09297], [46.52341,12.09353],
      [46.52366,12.09544], [46.52143,12.09400], [46.52054,12.09538], [46.52047,12.09374],
      [46.52027,12.09346], [46.51988,12.09400], [46.52020,12.09542], [46.52048,12.09572],
      [46.52125,12.09543], [46.52101,12.09653], [46.52136,12.09663], [46.52079,12.09719],
      [46.52007,12.09655], [46.52009,12.09719], [46.51971,12.09650], [46.51966,12.09843],
      [46.51909,12.09798], [46.51882,12.09602], [46.51844,12.09671], [46.51831,12.09589],
      [46.51792,12.09681], [46.51800,12.09744], [46.51760,12.09691], [46.51748,12.09626],
      [46.51780,12.09500], [46.51738,12.09367], [46.51736,12.09437], [46.51657,12.09561],
      [46.51634,12.09713], [46.51556,12.09644], [46.51537,12.09570], [46.51488,12.09524],
      [46.51418,12.09561], [46.51353,12.09502], [46.51143,12.09480], [46.51061,12.09565],
      [46.50916,12.09525], [46.50878,12.09635], [46.50695,12.09575], [46.50559,12.09623],
      [46.50457,12.09563], [46.50389,12.09562], [46.50236,12.09428], [46.50020,12.09562],
      [46.49928,12.09522], [46.49861,12.09585], [46.49853,12.09657], [46.49952,12.09804],
      [46.49961,12.09947], [46.50044,12.09961], [46.49861,12.10143], [46.49470,12.10309],
      [46.49324,12.10441], [46.49003,12.10429], [46.48838,12.10550],
      ...federaSpur
    ]
  },
  {
    color: '#9b3c4d',
    stops: ['malga', 'croda', 'ambrizzola', 'fiume', 'staulanza'],
    line: [
      ...federaSpur.slice().reverse(),
      [46.48639,12.10504], [46.48290,12.10495], [46.48199,12.10421], [46.48050,12.10524],
      [46.47868,12.10450], [46.47741,12.10512], [46.47597,12.10503], [46.47505,12.10431],
      [46.47194,12.10530], [46.46881,12.10769], [46.46762,12.10977], [46.46445,12.11128],
      [46.46324,12.11103], [46.46149,12.11243], [46.45980,12.11768], [46.45630,12.12038],
      [46.45517,12.12258], [46.45329,12.12280], [46.45290,12.12363], [46.45213,12.12331],
      [46.45116,12.12614], [46.44966,12.12702], [46.44808,12.12675], [46.44672,12.12770],
      [46.44538,12.12627], [46.44105,12.12423], [46.43878,12.12161], [46.43793,12.12203],
      [46.43738,12.12434], [46.43660,12.12420], [46.43639,12.12284], [46.43641,12.12344],
      [46.43427,12.12278], [46.43355,12.12453], [46.43184,12.12477], [46.43010,12.12289],
      [46.42800,12.12254], [46.42521,12.11943], [46.42450,12.11704], [46.42303,12.11571],
      [46.42110,12.10904], [46.42110,12.10595], [46.42050,12.10378], [46.42106,12.10433]
    ]
  }
];

function initTrailMap(L) {
  const picker = document.getElementById('map-picker');
  const layout = document.getElementById('map-layout');
  const fallback = document.getElementById('route-fallback');
  const list = document.getElementById('map-stops');
  const title = document.getElementById('map-stage-title');
  const summary = document.getElementById('map-stage-summary');
  const details = document.getElementById('map-stage-link');
  const compare = document.getElementById('map-compare');
  const hutDetail = document.getElementById('map-hut-detail');
  const hutLink = document.getElementById('map-hut-link');
  const buttons = [...picker.querySelectorAll('[data-stage]')];
  const nights = [...picker.querySelectorAll('[data-night]')];
  const map = L.map('trail-map', { scrollWheelZoom: false, zoomSnap: 0.25, zoomDelta: 1 });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  L.control.scale({ metric: false }).addTo(map);
  const markings = L.layerGroup().addTo(map);
  const overview = [trailStages[0].stops[0], ...trailStages.map(stage => stage.stops.at(-1))];
  const stacked = window.matchMedia('(max-width: 52rem)');
  let currentDay = 0;
  let currentStop = null;
  let currentHut = null;
  let bounds;

  function fitMap() {
    map.invalidateSize({ pan: false });
    map.fitBounds(bounds, { padding: currentHut ? [66, 72] : [35, 30], maxZoom: 14, animate: false });
    map.eachLayer(layer => {
      if (layer instanceof L.Popup) layer.update();
    });
  }

  function mapUrl(selection) {
    const url = new URL(location.href);
    for (const key of ['day', 'stop', 'hut']) {
      if (selection[key]) url.searchParams.set(key, selection[key]);
      else url.searchParams.delete(key);
    }
    url.hash = 'route';
    return url;
  }

  function remember() {
    if (location.protocol === 'file:') return;
    const selection = currentHut ? { hut: currentHut } : { day: currentDay, stop: currentStop };
    history.replaceState(null, '', mapUrl(selection));
  }

  for (const button of [...buttons, ...nights]) {
    const number = Number(button.dataset.stage || button.dataset.night);
    if (number) {
      const swatch = document.createElement('span');
      swatch.className = 'map-swatch';
      swatch.style.setProperty('--stage', trailStages[number - 1].color);
      swatch.setAttribute('aria-hidden', 'true');
      button.prepend(swatch);
    }
    button.addEventListener('click', () => {
      if (button.dataset.night) showHuts(number);
      else showDay(number);
      remember();
    });
  }
  compare.addEventListener('click', () => {
    if (currentHut) showDay(currentDay, currentStop);
    else showHuts(Math.min(currentDay || 1, hutNights.length));
    remember();
  });

  function drawRoute(visible, night = 0) {
    const comparing = Boolean(night);
    picker.classList.toggle('comparing', comparing);
    layout.classList.toggle('comparing', comparing);
    picker.setAttribute('aria-label', comparing ? 'Compare huts by night' : 'Choose a day to show on the map');
    list.setAttribute('aria-label', comparing ? `Night ${night} huts` : 'Map stops in walking order');
    compare.querySelector('span').textContent = comparing ? 'Back to route' : 'Compare huts';
    buttons.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === currentDay)));
    nights.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i + 1 === night)));
    hutDetail.hidden = hutLink.hidden = !comparing;
    summary.hidden = comparing;
    markings.clearLayers();
    list.replaceChildren();

    for (const leg of visible) {
      L.polyline(leg.line, { color: '#fffdf6', weight: 8, interactive: false }).addTo(markings);
    }
    for (const leg of visible) {
      L.polyline(leg.line, { color: leg.color, weight: 5, interactive: false }).addTo(markings);
    }
  }

  function stopLabel({ name, english }) {
    return `${name} (${english})`;
  }

  function appendStopName(container, { name, english }) {
    const heading = document.createElement('strong');
    const alias = document.createElement('small');
    heading.textContent = name;
    alias.className = 'place-alias';
    alias.textContent = english;
    container.append(heading, alias);
  }

  function addStopRow(index, stop, note, color, onClick) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    const text = document.createElement('span');
    const description = document.createElement('small');
    button.type = 'button';
    button.className = 'map-stop';
    button.style.setProperty('--stage', color);
    description.textContent = note;
    appendStopName(text, stop);
    text.append(description);
    button.append(index, text);
    button.addEventListener('click', onClick);
    row.append(button);
    list.append(row);
    return button;
  }

  function showHuts(night, selected = hutNights[night - 1][0].key) {
    const choices = hutNights[night - 1];
    currentHut = selected;
    const color = trailStages[night - 1].color;
    const [arrival, departure] = document.querySelectorAll(`#night-${night} time`);
    drawRoute(trailStages, night);
    title.textContent = `Night ${night} \u00b7 ${arrival.textContent}\u2013${departure.textContent}`;
    details.href = `#night-${night}`;
    details.textContent = `Night ${night} plan`;
    bounds = L.latLngBounds(choices.map(hut => trailStops[hut.key].point));
    fitMap();

    const controls = new Map();
    function select(hut, userAction = true) {
      currentHut = hut.key;
      for (const [key, { marker, icon, button }] of controls) {
        const active = key === currentHut;
        marker.setZIndexOffset(active ? 250 : 0);
        icon.setAttribute('aria-pressed', String(active));
        button.setAttribute('aria-pressed', String(active));
      }
      // Reuse the guide's credited figures rather than keeping a second photo catalog.
      const source = `img[src="photos/${hut.photo || hut.key}.webp"]`;
      const image = document.querySelector(`.day ${source}`) ||
        document.getElementById('extra-hut-photos').content.querySelector(source);
      const copy = document.createElement('div');
      const name = document.createElement('p');
      name.className = 'map-hut-name';
      name.textContent = stopLabel(trailStops[hut.key]);
      const note = document.createElement('p');
      const lead = document.createElement('strong');
      lead.textContent = `${hut === choices[0] ? 'Planned stop' : 'Alternative'}: ${hut.appeal}. `;
      note.append(lead, hut.stay);
      copy.append(name, note);
      hutDetail.replaceChildren(image.closest('figure').cloneNode(true), copy);
      hutLink.href = hut.url;
      hutLink.textContent = `${controls.get(hut.key).name} booking`;
      if (userAction) remember();
    }

    for (const [i, hut] of choices.entries()) {
      const stop = trailStops[hut.key];
      const name = stop.name.replace(/^Rifugio /, '');
      const symbol = document.createElement('span');
      symbol.className = i ? 'map-pin alternative' : 'map-pin';
      if (i) symbol.append(compare.querySelector('.hut-icon').cloneNode(true));
      else symbol.textContent = night;
      const label = document.createElement('span');
      label.className = 'hut-label';
      label.textContent = name;
      const above = i === 0 || stop.point[0] === bounds.getNorth();
      const marker = L.marker(stop.point, {
        icon: L.divIcon({
          className: above ? 'map-hut-pin label-above' : 'map-hut-pin',
          html: symbol,
          iconSize: [44, 56],
          iconAnchor: [22, above ? 41 : 15]
        })
      }).addTo(markings);
      const icon = marker.getElement();
      icon.append(label);
      icon.style.setProperty('--stage', color);
      icon.setAttribute('aria-label', `${stopLabel(stop)}, ${i ? 'alternative' : 'planned stop'} for Night ${night}`);
      marker.on('click', () => select(hut));
      icon.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ' || event.code === 'Space') {
          event.preventDefault();
          select(hut);
        }
      });

      const index = symbol.cloneNode(true);
      index.classList.replace('map-pin', 'map-stop-index');
      index.setAttribute('aria-hidden', 'true');
      const note = `${i ? 'Alternative' : 'Planned stop'} \u00b7 ${hut.appeal}`;
      const button = addStopRow(index, stop, note, color, () => {
        select(hut);
        map.panInside(stop.point, { padding: [60, 55], animate: false });
      });
      controls.set(hut.key, { marker, icon, button, name });
    }
    select(choices.find(hut => hut.key === selected), false);
  }

  function nightFor(key) {
    return hutNights.findIndex(group => group.some(hut => hut.key === key)) + 1;
  }

  function showDay(day, selectedStop = null) {
    currentDay = day;
    currentStop = selectedStop;
    currentHut = null;
    const stage = trailStages[day - 1];
    const visible = stage ? [stage] : trailStages;
    const keys = stage ? stage.stops : overview;
    drawRoute(visible);
    bounds = L.latLngBounds(visible.flatMap(leg => leg.line));
    for (const key of keys) bounds.extend(trailStops[key].point);
    fitMap();
    let selectedMarker;

    for (const [i, key] of keys.entries()) {
      const stop = trailStops[key];
      const stopNote = key === 'croda' && day === 5 ? 'From Lago Federa (Lake Federa), our Day 5 follows his Day 2 to Staulanza' : stop.note;
      const color = stage?.color ?? trailStages[Math.max(0, i - 1)].color;
      const badge = stage ? String(i + 1) : String(i || 'S');
      const marker = L.marker(stop.point, {
        title: stopLabel(stop),
        icon: L.divIcon({
          className: 'map-pin',
          html: badge,
          iconSize: [27, 27],
          iconAnchor: [13, 13],
          popupAnchor: [0, -12],
          tooltipAnchor: [9, 0]
        })
      }).addTo(markings);
      const icon = marker.getElement();
      icon.style.setProperty('--stage', color);
      icon.setAttribute('aria-label', stopLabel(stop));

      const popup = document.createElement('div');
      const note = document.createElement('small');
      note.textContent = stopNote;
      appendStopName(popup, stop);
      popup.append(note);
      const night = nightFor(key);
      if (night) {
        const link = document.createElement('a');
        link.className = 'map-compare-link';
        link.href = mapUrl({ hut: key });
        link.textContent = `Compare Night ${night} huts`;
        link.addEventListener('click', event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          showHuts(night, key);
          remember();
          picker.scrollIntoView({ block: 'nearest' });
          nights[night - 1].focus({ preventScroll: true });
        });
        popup.append(link);
      }
      marker.bindPopup(popup, { maxWidth: 210 });
      if (key === selectedStop) selectedMarker = marker;
      if (!stage) {
        const left = key === 'staulanza';
        marker.bindTooltip(stop.name.replace(/^Rifugio /, ''), {
          permanent: true,
          direction: left ? 'left' : 'right',
          offset: [left ? -23 : 5, 0]
        });
      }

      const index = document.createElement('span');
      index.className = 'map-stop-index';
      index.textContent = badge;
      addStopRow(index, stop, stopNote, color, () => {
        marker.openPopup();
        if (stacked.matches) {
          map.getContainer().scrollIntoView({ block: 'nearest' });
        }
      });
    }

    const article = stage ? document.getElementById(`day-${day}`) : null;
    title.textContent = article ? article.querySelector('h3').firstChild.textContent.trim() : 'Lago di Braies to Passo Staulanza';
    summary.textContent = article ? article.querySelector('.metrics').textContent : 'Four mountain huts, walking north to south.';
    details.href = article ? `#day-${day}` : '#days';
    details.textContent = article ? `Read the Day ${day} plan` : 'Read the day-by-day plan';
    if (selectedMarker) selectedMarker.openPopup();
  }

  function renderFromUrl() {
    const params = new URL(location.href).searchParams;
    const hut = params.get('hut');
    const night = nightFor(hut);
    if (night) {
      if (hut !== currentHut) showHuts(night, hut);
      return;
    }
    const key = params.get('day');
    const day = /^[1-5]$/.test(key ?? '') ? Number(key) : 0;
    const stop = day ? params.get('stop') : null;
    if (!bounds || currentHut || day !== currentDay || stop !== currentStop) showDay(day, stop);
  }

  layout.hidden = false;
  picker.hidden = false;
  fallback.hidden = true;
  renderFromUrl();
  new ResizeObserver(fitMap).observe(map.getContainer());
  window.addEventListener('popstate', renderFromUrl);
}

if (window.L) initTrailMap(window.L);
