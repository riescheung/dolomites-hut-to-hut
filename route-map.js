'use strict';

const trailStops = {
  braies: { name: 'Lago di Braies', note: 'Trailhead at the north shore', point: [46.69972, 12.08523] },
  forno: { name: 'Forcella Sora Forno', note: 'First high pass', point: [46.66760, 12.08320] },
  biella: { name: 'Rifugio Biella', note: 'Lunch stop below Croda del Becco', point: [46.66570, 12.08454] },
  sennes: { name: 'Rifugio Sennes', note: 'Night 1 on the Sennes plateau', point: [46.65353, 12.05950] },
  fodara: { name: 'Fodara Vedla', note: 'Mountain hamlet above the descent', point: [46.63564, 12.06096] },
  pederu: { name: 'Peder\u00fc', note: 'Lunch or water stop on the valley floor', point: [46.63891, 12.04169] },
  fanes: { name: 'Rifugio Fanes', note: 'Night 2', point: [46.61227, 12.01403] },
  lavarella: { name: 'Rifugio Lavarella', point: [46.61123, 12.00699] },
  limo: { name: 'Passo di Limo', note: 'Pass above Rifugio Fanes', point: [46.60936, 12.01531] },
  forcella: { name: 'Forcella del Lago', note: 'Steep descent on trail 20B', point: [46.55660, 12.00627] },
  lagolagazuoi: { name: 'Lago di Lagazuoi', note: 'Lake below the pass', point: [46.55166, 12.00491] },
  lagazuoi: { name: 'Rifugio Lagazuoi', note: 'Night 3 at about 9,000 ft', point: [46.52785, 12.00796] },
  travenanzes: { name: 'Forcella Travenanzes', note: 'Falzarego exit branches off here', point: [46.53091, 12.01997] },
  bos: { name: 'Col dei Bos', note: 'Traverse below Tofana di Rozes', point: [46.53356, 12.03547] },
  dibona: { name: 'Rifugio Dibona', note: 'Optional lunch detour', point: [46.53240, 12.06991] },
  ranona: { name: 'Ra Nona', note: 'Cross SR48 and pick up trail 440', point: [46.51914, 12.02752] },
  torri: { name: 'Rifugio Scoiattoli', note: 'Optional loop below Cinque Torri', point: [46.50809, 12.04661] },
  averau: { name: 'Rifugio Averau', note: 'Night 4', point: [46.49958, 12.04044] },
  croda: { name: 'Rifugio Croda da Lago', point: [46.48652, 12.10574] },
  giau: { name: 'Passo Giau', note: 'Road pass reached on the 452 walking bypass', point: [46.48252, 12.05367] },
  mondeval: { name: 'Mondeval', note: 'Meadows after Forcella Giau', point: [46.46992, 12.08854] },
  ambrizzola: { name: 'Forcella Ambrizzola', note: 'Turn south toward Monte Pelmo', point: [46.46881, 12.10769] },
  fiume: { name: 'Citt\u00e0 di Fiume', note: 'Optional fifth hut night on the six-day plan', point: [46.43696, 12.12248] },
  staulanza: { name: 'Passo Staulanza', note: 'Finish and prearranged pickup at the rifugio', point: [46.42106, 12.10433] }
};

// First hut in each group is the original overnight stop. Alternatives are
// locations, not waypoints to splice into the walking lines.
const hutNights = [
  [
    {
      key: 'sennes', appeal: 'Open plateau',
      stay: 'Views across the Sennes plateau and a shorter first day than Fodara. Ask for a room with its own shower. Breakfast is included, dinner is separate.',
      url: 'https://www.sennes.com/en/contact/'
    },
    {
      key: 'fodara', appeal: 'South Tyrolean cooking',
      stay: 'Walk about 1.3 mi farther on Day 1 and save that distance on Day 2. The family serves a seasonal dinner. Private rooms have their own bathrooms; bunk rooms share.',
      url: 'https://www.fodara.it/en'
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
      stay: 'A Ladin dinner and a breakfast buffet. The Piz Stiga offer was one room for three with a private bathroom. Check the third bed before paying.',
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
      key: 'lagazuoi', appeal: 'Sunset at 9,000 ft',
      stay: 'On a clear evening you can watch the sun set over layers of peaks from the terrace. Even private rooms share bathrooms, and hot showers cost extra.',
      url: 'https://rifugiolagazuoi.com/EN/disponibilita.php#TabDisp'
    },
    {
      key: 'dibona', appeal: 'Below the Tofana cliffs',
      stay: 'Going via Lagazuoi adds roughly 4 mi to Day 3, including the rocky traverse. Check daylight and dinner time. If a room is empty, ask about blocking the spare bunks for privacy.',
      url: 'https://www.rifugiodibona.app/en'
    }
  ],
  [
    {
      key: 'averau', appeal: 'Dinner on the saddle',
      stay: 'The pick for local pasta, a long wine list and breakfast facing the peaks. Some rooms have private bathrooms. The original walk continues to Passo Giau.',
      url: 'https://www.rifugioaverau.it/en/sleep/'
    },
    {
      key: 'croda', appeal: 'Lakeside sunrise and sauna',
      stay: 'Dorms sleep 6, 9 or 15. The route from Cinque Torri via Lake Federa skips Passo Giau and Mondeval, rejoining at Forcella Ambrizzola. Replan Days 4 and 5 before booking.',
      url: 'https://www.crodadalago.it/en/booking/'
    },
    {
      key: 'torri', appeal: 'Front row at Cinque Torri', photo: 'cinque-torri',
      stay: 'Stop at the rock towers before the climb to Averau. That climb moves to Day 5 if you follow the original walk. The hut offered a waitlist, not three beds.',
      url: 'https://www.rifugioscoiattoli.it/booking/eng/'
    }
  ]
];

// Simplified from OSM's Alta Via 1 and signed trail relations, including the
// Day 4 Tofana traverse and the Day 5 hiking bypass (464/452) and exit (472).
const trailStages = [
  {
    color: '#255842',
    stops: ['braies', 'forno', 'biella', 'sennes'],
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
      [46.65355,12.05959]
    ]
  },
  {
    color: '#245e86',
    stops: ['sennes', 'fodara', 'pederu', 'fanes'],
    line: [
      [46.65355,12.05959], [46.65251,12.05957], [46.65024,12.06205], [46.64760,12.05979],
      [46.64241,12.06132], [46.64041,12.06072], [46.63954,12.05932], [46.63622,12.06010],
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
    stops: ['fanes', 'limo', 'forcella', 'lagolagazuoi', 'lagazuoi'],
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
      [46.53139,12.01060], [46.53050,12.01310], [46.53008,12.01198], [46.52883,12.01147],
      [46.52853,12.01040], [46.52778,12.01054], [46.52783,12.00859], [46.52785,12.00796]
    ]
  },
  {
    color: '#645075',
    stops: ['lagazuoi', 'travenanzes', 'bos', 'dibona', 'ranona', 'torri', 'averau'],
    line: [
      [46.52785,12.00796], [46.52778,12.01054], [46.52853,12.01040], [46.52883,12.01147],
      [46.53008,12.01198], [46.53050,12.01310], [46.53136,12.01815], [46.53090,12.01996],
      [46.53436,12.02840], [46.53445,12.03160], [46.53356,12.03547], [46.53145,12.03732],
      [46.53065,12.04338], [46.53144,12.04585], [46.53120,12.04738], [46.53360,12.05552],
      [46.53666,12.06060], [46.53931,12.06367], [46.53811,12.06587], [46.53806,12.06519],
      [46.53579,12.06805], [46.53568,12.06722], [46.53521,12.06785], [46.53493,12.06601],
      [46.53400,12.06712], [46.53404,12.06522], [46.53418,12.06414], [46.53323,12.06245],
      [46.53102,12.06038], [46.53122,12.05791], [46.52822,12.05311], [46.52805,12.05156],
      [46.52834,12.04921], [46.52900,12.04824], [46.52880,12.04588], [46.52922,12.04467],
      [46.52817,12.04273], [46.52857,12.03916], [46.52725,12.04059], [46.52788,12.03944],
      [46.52762,12.03850], [46.52439,12.03698], [46.52185,12.03046], [46.51914,12.02752],
      [46.51758,12.02889], [46.51610,12.02888], [46.51583,12.03188], [46.51391,12.03676],
      [46.51164,12.03657], [46.51016,12.03756], [46.50779,12.03762], [46.50655,12.03932],
      [46.50574,12.04206], [46.50605,12.04504], [46.50712,12.04643], [46.50807,12.04659],
      [46.50712,12.04643], [46.50605,12.04504], [46.50581,12.04248], [46.50462,12.04315],
      [46.50313,12.04291], [46.49970,12.04113], [46.49960,12.04033]
    ]
  },
  {
    color: '#9b3c4d',
    stops: ['averau', 'giau', 'mondeval', 'ambrizzola', 'fiume', 'staulanza'],
    line: [
      [46.49960,12.04033], [46.49895,12.03948], [46.49909,12.04032], [46.49855,12.04069],
      [46.49788,12.03819], [46.49814,12.03606], [46.49713,12.03625], [46.49612,12.04158],
      [46.49432,12.04325], [46.49190,12.04417], [46.49104,12.04673], [46.48933,12.04745],
      [46.48919,12.05003], [46.48508,12.05337], [46.48252,12.05377], [46.48039,12.05714],
      [46.47992,12.05946], [46.47715,12.06146], [46.47461,12.06448], [46.47414,12.06583],
      [46.47435,12.06759], [46.47623,12.07148], [46.47546,12.07225], [46.47523,12.07366],
      [46.47302,12.07468], [46.47033,12.08313], [46.46992,12.08854], [46.46892,12.09291],
      [46.46957,12.10139], [46.46881,12.10769], [46.46762,12.10977], [46.46445,12.11128],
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

  function addStopRow(index, name, note, color, onClick) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    const text = document.createElement('span');
    const heading = document.createElement('strong');
    const description = document.createElement('small');
    button.type = 'button';
    button.className = 'map-stop';
    button.style.setProperty('--stage', color);
    heading.textContent = name;
    description.textContent = note;
    text.append(heading, description);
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
      for (const [key, { icon, button }] of controls) {
        icon.setAttribute('aria-pressed', String(key === currentHut));
        button.setAttribute('aria-pressed', String(key === currentHut));
      }
      // Reuse the guide's credited figures rather than keeping a second photo catalog.
      const source = `img[src="photos/${hut.photo || hut.key}.webp"]`;
      const image = document.querySelector(`.day ${source}`) ||
        document.getElementById('extra-hut-photos').content.querySelector(source);
      const note = document.createElement('p');
      const lead = document.createElement('strong');
      lead.textContent = `${hut === choices[0] ? 'Original' : 'Alternative'}: ${hut.appeal}. `;
      note.append(lead, hut.stay);
      hutDetail.replaceChildren(image.closest('figure').cloneNode(true), note);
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
      const above = stop.point[0] === bounds.getNorth();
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
      icon.setAttribute('aria-label', `${name}, ${i ? 'alternative' : 'original'} for Night ${night}`);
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
      const note = `${i ? 'Alternative' : 'Original'} \u00b7 ${hut.appeal}`;
      const button = addStopRow(index, name, note, color, () => {
        select(hut);
        map.panInside(stop.point, { padding: [60, 55], animate: false });
      });
      controls.set(hut.key, { icon, button, name });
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
      const color = stage?.color ?? trailStages[Math.max(0, i - 1)].color;
      const badge = stage ? String(i + 1) : String(i || 'S');
      const marker = L.marker(stop.point, {
        title: stop.name,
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
      icon.setAttribute('aria-label', stop.name);

      const popup = document.createElement('div');
      const name = document.createElement('strong');
      name.textContent = stop.name;
      const note = document.createElement('small');
      note.textContent = stop.note;
      popup.append(name, note);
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
      addStopRow(index, stop.name, stop.note, color, () => {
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
