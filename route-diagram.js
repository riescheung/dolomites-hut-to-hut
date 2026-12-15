'use strict';

(() => {
  const root = document.getElementById('route-diagram');
  const map = document.getElementById('terrain-map');
  const ns = 'http://www.w3.org/2000/svg';
  const shadow = '#17231d';
  const cream = '#fff8e8';
  const sharedTrail = trailStages[4].line.slice(federaSpur.length - 1);
  const overlay = {
    ours: 'var(--diagram-ours)',
    his: 'var(--diagram-his)',
    shared: 'var(--diagram-shared)',
    dash: '16 16'
  };
  const at = key => trailStops[key].point;
  const ambrizzolaIndex = sharedTrail.findIndex(([lat, lon]) => lat === at('ambrizzola')[0] && lon === at('ambrizzola')[1]);

  // Route and lake geometry derived from OpenStreetMap contributors (ODbL).
  // AV1 relation 177743; Falzarego via 441 and 452; Agordo via trail 548.
  const falzaregoApproach = [
    [46.51872,12.00882], [46.51345,12.02059], [46.50670,12.02635], [46.49976,12.03641],
    [46.49970,12.04113], [46.50276,12.04438], [46.50807,12.04659], [46.50370,12.05324],
    [46.50196,12.05219], [46.49927,12.05277], [46.49529,12.05679], [46.49260,12.05718],
    [46.48796,12.05379], [46.48252,12.05367], [46.47992,12.05946], [46.47715,12.06146],
    [46.47414,12.06583], [46.47623,12.07148], [46.47523,12.07366], [46.47302,12.07468],
    [46.47033,12.08313], [46.46892,12.09291], [46.46957,12.10139], at('ambrizzola')
  ];
  const otherLines = [
    [...falzaregoApproach, ...sharedTrail.slice(0, ambrizzolaIndex).reverse()],
    sharedTrail,
    [
      at('staulanza'), [46.41851,12.09551], [46.42055,12.08773], [46.42095,12.08195],
      [46.41883,12.07176], [46.41563,12.07110], [46.41230,12.07500], [46.40835,12.07743],
      [46.40817,12.07464], [46.40524,12.07468], [46.40661,12.07324], [46.40501,12.07186],
      [46.40549,12.07086], [46.40150,12.07269], [46.39937,12.06885]
    ],
    [
      [46.39937,12.06885], [46.39970,12.06145], [46.39362,12.05682], [46.39046,12.05191],
      [46.38831,12.05066], [46.38631,12.04454], [46.38618,12.03958], [46.38235,12.03559],
      [46.38256,12.03401], [46.38082,12.03147], [46.37970,12.02533], [46.37660,12.02076],
      [46.37445,12.02050], [46.36846,12.01575], [46.36001,12.01700], [46.35743,12.01974],
      [46.35806,12.02034], [46.35764,12.02471], [46.35412,12.03100]
    ],
    [
      [46.35412,12.03100], [46.35720,12.03209], [46.35755,12.03532], [46.35700,12.03750],
      [46.35527,12.03888], [46.35406,12.04409], [46.35369,12.04072], [46.35153,12.04433],
      [46.34352,12.04067], [46.34096,12.04105], [46.34069,12.04234], [46.33757,12.04430],
      [46.33601,12.04391], [46.33428,12.04135], [46.33128,12.04613], [46.32361,12.04562],
      [46.32358,12.04774], [46.32672,12.04965], [46.32838,12.05573], [46.32663,12.06032],
      [46.32477,12.06196], [46.32444,12.06606], [46.32262,12.06733], [46.32142,12.07048]
    ],
    [
      [46.32142,12.07048], [46.31908,12.06976], [46.31677,12.06589], [46.31722,12.06398],
      [46.31493,12.06165], [46.31035,12.06199], [46.31081,12.06056], [46.30417,12.05446],
      [46.30448,12.05225], [46.29916,12.05210], [46.30055,12.04964], [46.30008,12.04807],
      [46.29879,12.04845], [46.29733,12.04529], [46.29806,12.04391], [46.28831,12.03062],
      [46.28456,12.03412], [46.28517,12.03268]
    ]
  ];

  const water = [
    [[46.48974,12.10336], [46.48724,12.10377], [46.48722,12.10438], [46.48676,12.10389],
      [46.48631,12.10468], [46.48666,12.10544], [46.48796,12.10536], [46.48994,12.10400]],
    [[46.39817,12.06042], [46.39882,12.06019], [46.39932,12.06116], [46.39914,12.06224],
      [46.39848,12.06221]],
    [[46.41110,12.01497], [46.41054,12.01295], [46.40863,12.01199], [46.40653,12.01301],
      [46.40524,12.01259], [46.40349,12.01370], [46.40236,12.01334], [46.40172,12.01488],
      [46.40023,12.01322], [46.39888,12.01187], [46.39808,12.01249], [46.39994,12.01582],
      [46.40484,12.02053], [46.40541,12.01992], [46.40552,12.01844], [46.40649,12.01834],
      [46.40721,12.01963], [46.40949,12.01720], [46.41127,12.01685]],
    [[46.68930,12.08559], [46.68930,12.08177], [46.68960,12.08134], [46.69063,12.08142],
      [46.69129,12.08062], [46.69425,12.08350], [46.69674,12.08344], [46.69696,12.08410],
      [46.69816,12.08448], [46.69877,12.08530], [46.69862,12.08658], [46.69952,12.08700],
      [46.70035,12.08834], [46.69772,12.08787], [46.69602,12.08796], [46.69439,12.08808],
      [46.69316,12.08687], [46.69119,12.08682], [46.69097,12.08624], [46.68945,12.08601]]
  ];

  const stages = trailStages.map((stage, i) => ({
    end: trailStops[stage.stops.at(-1)].name,
    line: stage.line,
    color: ['#a8d9a6', '#8ed7ed', '#f3bc73', '#c6b5eb', '#f8a7bd'][i],
    metrics: document.querySelector(`#day-${i + 1} .metrics`).textContent.trim(),
    href: `#day-${i + 1}`
  }));
  const other = [
    ['Rifugio Croda da Lago', '10.5 mi', '2,300', '2,500', '#f3bc73'],
    ['Rifugio Passo Staulanza', '6.3 mi', '1,100', '2,000', '#8ed7ed'],
    ['Rifugio Coldai', '3.6 mi', '1,650', '500', '#e9d38a'],
    ['Rifugio Vazzoler', '5.5 mi', '800', '2,100', '#a8d9a6'],
    ['Rifugio Carestiato', '5.6 mi', '1,950', '1,600', '#f8a7bd'],
    ['Agordo', '4.5 mi', '', '4,000', '#bececb']
  ].map(([end, miles, up, down, color], i) => ({
    end, line: otherLines[i], color, metrics: `${miles}${up ? ` \u00b7 +${up} ft` : ''} \u00b7 \u2212${down} ft`
  }));

  const views = {
    ours: { frame: [76, 0, 572, 662], name: 'Our five-day Dolomites hike', description: 'Lago di Braies to Passo Staulanza via Fodara Vedla, Fanes, Dibona and Malga Federa. Our Day 4 reaches Lago Federa, the end of his Day 1. From the lake to Staulanza, our Day 5 follows his Day 2.' },
    his: { frame: [76, 348, 572, 580], name: 'His six-day Dolomites hike', description: 'Passo Falzarego to Agordo via Croda da Lago, Staulanza, Coldai, Vazzoler and Carestiato.' },
    both: { frame: [76, 0, 572, 930], name: 'Both Dolomites routes overlaid', description: 'Our five-day route is solid blue from Lago di Braies to Passo Staulanza. His six-day route is dashed orange from Passo Falzarego to Agordo. We reach Lago Federa on Day 4, where he ends Day 1. The blue-and-orange line from the lake to Passo Staulanza is our Day 5 and his Day 2.' }
  };

  const oursPins = [
    [at('braies'), 'Lago di Braies', 'Lake Braies \u00b7 Sep 24 start', 19, 5],
    [at('fodara'), 'Fodara Vedla', 'Night 1', -19, -10],
    [at('fanes'), 'Rifugio Fanes', 'Night 2', -18, 1],
    [at('dibona'), 'Rifugio Dibona', 'Night 3', 19, -2],
    [at('malga'), 'Malga Federa', 'Night 4', 18, 3]
  ];
  const otherPins = [
    [otherLines[0][0], 'Passo Falzarego', 'Start \u00b7 Sep 20', -9, -27],
    ...other.slice(2).map(({ end, line }, i) => [
      line.at(-1), end.replace('Rifugio ', ''),
      i === 3 ? 'His finish \u00b7 Sep 25' : `Night ${i + 3}`,
      [-20, -19, 19, 19][i], [5, 2, 6, 5][i]
    ])
  ];
  const ourBadges = [
    [[46.67499,12.09262], 19, 1], [[46.62918,12.03935], 20, 8],
    [[46.56963,12.00903], 23, 1], [[46.50695,12.09575], 20, 2],
    [[46.44966,12.12702], 19, -17]
  ];
  const hisBadges = [
    [[46.50196,12.05219], 57, -26], [[46.45213,12.12331], 19, -13],
    [[46.42095,12.08195], -17, -14], [[46.37660,12.02076], -17, -5],
    [[46.34069,12.04234], 19, 0], [[46.301,12.05], -18, 5]
  ];

  const layers = svg('g');
  map.append(layers);

  function svg(tag, attrs = {}, text = '') {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    return node;
  }

  // Local equidistant projection. Keep in sync with build-relief.py.
  function project([lat, lon]) {
    return [(lon - 11.82) * Math.cos(46.49 * Math.PI / 180) * 2000, (46.726 - lat) * 2000];
  }

  function path(line) {
    return line.map((p, i) => `${i ? 'L' : 'M'}${project(p).map(n => n.toFixed(1)).join(' ')}`).join(' ');
  }

  function stroke(line, color, width, dash) {
    const attrs = { d: path(line), class: 'diagram-map-stroke', stroke: color, 'stroke-width': width };
    if (dash) attrs['stroke-dasharray'] = dash;
    return svg('path', attrs);
  }

  function label(x, y, name, sub, dx, dy, kind = '') {
    const anchor = dx < 0 ? 'end' : 'start';
    const node = svg('text', { x: x + dx, y: y + dy, 'text-anchor': anchor, class: `diagram-place ${kind}` }, name);
    if (sub) node.append(svg('tspan', { x: x + dx, dy: 19, class: 'diagram-subtitle' }, sub));
    return node;
  }

  function pin(group, point, name, sub, dx, dy, kind = 'hut', color = cream) {
    const [x, y] = project(point);
    if (kind === 'peak') {
      group.append(svg('path', { d: `M${x - 7} ${y + 5}l7 -12 7 12z`, fill: '#e6ddc8', stroke: shadow, 'stroke-width': 1.5 }));
    } else if (kind !== 'lake') {
      const attrs = { cx: x, cy: y, r: kind === 'end' ? 8.5 : 6.5, fill: color, stroke: shadow, 'stroke-width': 2.8 };
      if (kind === 'shared') group.append(svg('circle', { cx: x, cy: y, r: 10, fill: shadow, stroke: overlay.his, 'stroke-width': 2 }));
      group.append(svg('circle', attrs));
    }
    group.append(label(x, y, name, sub, dx, dy, kind === 'peak' ? 'diagram-peak' : kind === 'lake' ? 'diagram-lake' : ''));
  }

  function routeTag(group, point, text, color, width, dx, dy) {
    const [x, y] = project(point);
    const tip = x + dx, left = dx < 0 ? tip - width : tip, top = y + dy;
    group.append(
      svg('path', { d: `M${x} ${y}L${tip} ${top + 17}`, stroke: color, 'stroke-width': 2 }),
      svg('rect', { x: left, y: top, width, height: 34, rx: 3, fill: color, stroke: shadow, 'stroke-width': 2 }),
      svg('text', { x: left + width / 2, y: top + 23, 'text-anchor': 'middle', class: 'diagram-map-tag' }, text)
    );
  }

  function badge(group, [point, dx, dy], index, { color, metrics }) {
    const [x, y] = project(point);
    const ax = x + dx, ay = y + dy;
    group.append(svg('path', { d: `M${x} ${y}L${ax} ${ay}`, stroke: color, 'stroke-width': 1.5 }));
    group.append(svg('circle', { cx: ax, cy: ay, r: 12, fill: color, stroke: shadow, 'stroke-width': 2.25 }));
    group.append(svg('text', { x: ax, y: ay + 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: shadow, class: 'diagram-hop' }, index + 1));
    group.append(label(ax, ay, metrics.split(' \u00b7 ')[0], '', dx < 0 ? -17 : 17, 5, 'diagram-hop'));
  }

  function direction(group, [x, y, width, height]) {
    const rx = x + width - 28, top = y + 46, sx = x + 25, sy = y + height - 27;
    const size = 145; // Five miles in projection units.
    group.append(
      svg('path', { d: `M${rx} ${top}v-21l-5 8m5-8 5 8`, fill: 'none', stroke: cream, 'stroke-width': 2 }),
      svg('text', { x: rx, y: top + 19, 'text-anchor': 'middle', class: 'diagram-compass' }, 'N'),
      svg('path', { d: `M${sx} ${sy - 8}v8h${size}v-8`, fill: 'none', stroke: shadow, 'stroke-width': 5 }),
      svg('path', { d: `M${sx} ${sy - 8}v8h${size}v-8`, fill: 'none', stroke: cream, 'stroke-width': 2 }),
      svg('text', { x: sx + size / 2, y: sy - 10, 'text-anchor': 'middle', class: 'diagram-compass' }, '5 mi')
    );
  }

  function draw(mode) {
    const ours = mode !== 'his';
    const his = mode !== 'ours';
    const both = mode === 'both';
    const view = views[mode];
    const ground = svg('g');
    for (const lake of water) ground.append(svg('path', { d: `${path(lake)} Z`, class: 'diagram-water' }));

    const tracks = svg('g');
    const all = [...(ours ? stages : []), ...(his ? other : [])];
    if (both) {
      const hisOnly = [falzaregoApproach, ...otherLines.slice(2)];
      for (const { line } of stages) tracks.append(stroke(line, shadow, 17));
      for (const line of hisOnly) tracks.append(stroke(line, shadow, 16));
      tracks.append(stroke(sharedTrail, shadow, 20));
      for (const { line } of stages) tracks.append(stroke(line, overlay.ours, 10));
      for (const line of hisOnly) tracks.append(stroke(line, overlay.his, 9, overlay.dash));
      tracks.append(stroke(sharedTrail, overlay.ours, 14), stroke(sharedTrail, shadow, 8), stroke(sharedTrail, overlay.his, 5, overlay.dash));
    } else {
      for (const stage of all) tracks.append(stroke(stage.line, shadow, 12));
      for (const stage of all) tracks.append(stroke(stage.line, stage.color, 7.5));
      if (ours) tracks.append(stroke(federaSpur, stages[3].color, 3.5, '3 8'));
    }

    const labels = svg('g');
    if (!both) (ours ? ourBadges : hisBadges).forEach((item, i) => badge(labels, item, i, all[i]));
    if (ours) {
      for (const [point, name, sub, dx, dy] of oursPins) {
        pin(labels, point, name, sub, dx, dy, 'hut', both ? overlay.ours : cream);
      }
      pin(labels, [46.537008,12.051053], 'Tofana di Rozes', '10,581 ft', both ? 13 : -16, both ? -39 : -9, 'peak');
    }
    if (his) {
      for (const [point, name, sub, dx, dy] of otherPins) {
        pin(labels, point, name, sub, dx, dy, 'hut', both ? overlay.his : cream);
      }
      if (!both) pin(labels, at('torri'), 'Cinque Torri', '', -15, 2);
      pin(labels, [46.48252,12.05367], 'Passo Giau', '', -15, both ? 28 : 16, 'hut', both ? overlay.his : cream);
      pin(labels, [46.40499,12.01557], 'Lago di Alleghe', '', -14, -10, 'lake');
      pin(labels, [46.38013,12.05335], 'Monte Civetta', '10,564 ft', 13, both ? 24 : -10, 'peak');
    }
    pin(labels, [46.419977,12.134728], 'Monte Pelmo', '10,394 ft', 12, -36, 'peak');
    if (ours) pin(labels, sharedTrail[0], 'Lago Federa', 'Our Day 4 / his Day 1', -16, -13, both ? 'shared' : 'lake', overlay.ours);
    else pin(labels, sharedTrail[0], 'Croda da Lago', 'Night 1', 16, -3);
    pin(labels, at('staulanza'), 'Passo Staulanza', both ? 'Our finish / his Night 2' : ours ? 'Our finish \u00b7 Sep 28' : 'Night 2', 19, 15, both ? 'shared' : 'end', both ? overlay.ours : cream);
    if (ours) routeTag(labels, [46.44966,12.12702], 'OUR DAY 5 / HIS DAY 2', overlay.shared, 302, -23, -18);
    if (both) {
      routeTag(labels, at('braies'), 'OUR START', overlay.ours, 154, -24, -28);
      routeTag(labels, falzaregoApproach[0], 'HIS START', overlay.his, 143, -19, 9);
      routeTag(labels, at('staulanza'), 'OUR FINISH', overlay.ours, 161, 24, 45);
      routeTag(labels, otherLines.at(-1).at(-1), 'HIS FINISH', overlay.his, 149, -18, -47);
    }
    direction(labels, view.frame);
    layers.replaceChildren(ground, tracks, labels);
    map.setAttribute('viewBox', view.frame.join(' '));
    document.getElementById('terrain-title').textContent = view.name;
    document.getElementById('terrain-description').textContent = view.description;
  }

  function fillPlan(id, legs) {
    const list = document.querySelector(`#diagram-${id} ol`);
    legs.forEach((leg, i) => {
      const item = document.createElement('li');
      item.className = 'diagram-step';
      item.style.setProperty('--leg', leg.color);
      const index = document.createElement('span');
      index.className = 'diagram-step-badge';
      index.setAttribute('aria-hidden', 'true');
      index.textContent = i + 1;
      const body = document.createElement(leg.href ? 'a' : 'span');
      if (leg.href) body.href = leg.href;
      const name = document.createElement('strong');
      name.textContent = `Day ${i + 1}: ${leg.end}`;
      const metrics = document.createElement('small');
      metrics.textContent = leg.metrics;
      body.append(name, metrics);
      item.append(index, body);
      list.append(item);
    });
  }

  const buttons = [...root.querySelectorAll('[data-diagram]')];
  const legend = [...root.querySelectorAll('[data-line]')];
  function setView(mode, updateLink = false) {
    draw(mode);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.diagram === mode)));
    legend.forEach(item => { item.hidden = mode !== 'both' && item.dataset.line !== mode; });
    root.classList.toggle('is-overlay', mode === 'both');
    document.getElementById('diagram-our-key').textContent = mode === 'both' ? 'Our 5 days' : 'Our stages';
    document.getElementById('diagram-his-key').textContent = mode === 'both' ? 'His 6 days' : 'His stages';
    document.getElementById('diagram-ours').hidden = mode === 'his';
    document.getElementById('diagram-his').hidden = mode === 'ours';
    document.getElementById('diagram-overlap').hidden = mode === 'his';
    document.getElementById('diagram-change').textContent = views[mode].name;
    if (!updateLink || location.protocol === 'file:') return;
    const url = new URL(location.href);
    if (mode === 'ours') url.searchParams.delete('diagram');
    else url.searchParams.set('diagram', mode);
    url.hash = 'route-diagram';
    history.replaceState(null, '', url);
  }

  function readView() {
    const mode = new URL(location.href).searchParams.get('diagram');
    return mode === 'his' || mode === 'both' ? mode : 'ours';
  }

  fillPlan('ours', stages);
  fillPlan('his', other);
  setView(readView());
  for (const button of buttons) button.addEventListener('click', () => setView(button.dataset.diagram, true));
  window.addEventListener('popstate', () => setView(readView()));
  document.getElementById('diagram-fallback').hidden = true;
  document.getElementById('diagram-interactive').hidden = false;
})();
