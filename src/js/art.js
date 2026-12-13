// Cartoon scenes for the cards: a painted backdrop + a big main character + a few props.
// Every card (real or fake) gets one, so the picture never gives the answer away.
// Spec: ['scene', 'main emoji', 'prop', 'prop', ...]  (see the "Art:" lines in QUESTIONS.md)
(() => {
const INK = '#2b1d12', W = 320, H = 170, S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round"`;
const sky = (a, b) => `<defs><linearGradient id="SKY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#SKY)"/>`;
const sun = (x, y, r = 18, c = '#ffd75e') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S}/>`;
const cloud = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 14a12 12 0 0 1 10-16a15 15 0 0 1 28-2a11 11 0 0 1 16 18z" fill="#fff" ${S}/></g>`;
const hill = (y, c, amp = 14) => `<path d="M-10 ${H + 10}V${y}Q60 ${y - amp} 130 ${y}T260 ${y}T340 ${y - 4}V${H + 10}z" fill="${c}" ${S}/>`;
const ground = (y, c) => `<rect x="-5" y="${y}" width="${W + 10}" height="${H - y + 5}" fill="${c}" ${S}/>`;
const house = (x, y, w, h, c, roof = '#c0502e') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${S}/><path d="M${x - 5} ${y}L${x + w / 2} ${y - h * .55}L${x + w + 5} ${y}z" fill="${roof}" ${S}/><rect x="${x + w * .38}" y="${y + h * .45}" width="${w * .24}" height="${h * .55}" fill="${INK}"/>`;
const tower = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${S}/>` +
  Array.from({length: Math.floor(h / 16)}, (_, r) => Array.from({length: Math.floor(w / 14)}, (_, k) => `<rect x="${x + 5 + k * 14}" y="${y + 6 + r * 16}" width="7" height="8" fill="#ffe9a8"/>`).join('')).join('');
const waves = (y, c) => `<path d="M-10 ${y}q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V${H + 10}H-10z" fill="${c}" ${S}/>`;
const stars = n => Array.from({length: n}, (_, i) => `<circle cx="${(i * 73) % W}" cy="${(i * 37) % 110 + 6}" r="${i % 3 ? 1.4 : 2.2}" fill="#fff8d6"/>`).join('');
const snowflakes = n => Array.from({length: n}, (_, i) => `<circle cx="${(i * 61) % W}" cy="${(i * 29) % 120 + 5}" r="2.2" fill="#fff"/>`).join('');

const SCENES = {
  town: () => sky('#8fd3ff', '#d9f2ff') + sun(272, 34) + cloud(30, 26) + ground(122, '#9cd66b') + house(18, 92, 46, 34, '#ffe3b3') + house(250, 88, 52, 38, '#ffd0c2', '#7a4a2a'),
  city: () => sky('#9fc7ff', '#e5efff') + cloud(200, 20, .9) + tower(10, 50, 48, 90, '#7b8db3') + tower(262, 40, 52, 100, '#93a5c9') + ground(136, '#8a8f99'),
  field: () => sky('#9ad7ff', '#e8f7ff') + sun(40, 34) + cloud(220, 24) + hill(118, '#a9de72', 18) + hill(142, '#86c95a', 10),
  farm: () => sky('#a5dcff', '#effaff') + sun(282, 30) + hill(120, '#b7e27f', 12) + `<rect x="16" y="78" width="54" height="46" fill="#c0392b" ${S}/><path d="M10 80L43 52L76 80z" fill="#8e2a20" ${S}/><path d="M30 124V98h26v26" fill="none" ${S}/>` + `<path d="M250 124h60M250 112h60" stroke="${INK}" stroke-width="3"/>`,
  mountain: () => sky('#a3d4ff', '#eef7ff') + cloud(150, 18, .8) + `<path d="M-10 150L70 40L150 150z" fill="#8c9db8" ${S}/><path d="M50 66L70 40L90 66L80 60L70 70L60 60z" fill="#fff" ${S}/><path d="M160 150L250 30L340 150z" fill="#7b8ca8" ${S}/><path d="M228 58L250 30L272 58L260 52L250 62L240 52z" fill="#fff" ${S}/>` + hill(140, '#86c95a', 8),
  desert: () => sky('#ffc98a', '#ffecc7') + sun(270, 40, 22, '#fff1b8') + hill(124, '#f1c27a', 10) + `<path d="M40 124V84q0-8 7-8t7 8v40M40 100h-10v-14M54 94h10v-12" fill="#5fae5a" ${S}/>`,
  sea: () => sky('#8fd8ff', '#dff6ff') + sun(276, 30) + cloud(26, 24, .9) + waves(104, '#3fa7e0') + waves(132, '#2a86c4'),
  beach: () => sky('#8fdcff', '#e6f9ff') + sun(40, 30) + waves(98, '#46b3e6') + `<path d="M-10 ${H + 10}V128Q120 112 340 124V${H + 10}z" fill="#ffe0a3" ${S}/>` + `<path d="M276 128V82" ${S} fill="none"/><path d="M276 82q-26-6-34 10M276 82q26-6 34 10M276 82q-6-20 10-26" fill="none" stroke="#3e9b4a" stroke-width="6" stroke-linecap="round"/>`,
  island: () => sky('#9ad9ff', '#e8f8ff') + cloud(220, 20) + waves(118, '#3fa7e0') + `<path d="M40 122Q160 60 280 122z" fill="#9ad66b" ${S}/>` + waves(142, '#2a86c4'),
  snow: () => sky('#bcd7f0', '#f1f6fb') + snowflakes(22) + hill(118, '#ffffff', 16) + hill(142, '#e6eef7', 8),
  night: () => sky('#1d2552', '#43407a') + stars(26) + `<circle cx="268" cy="36" r="17" fill="#fff3c4" ${S}/>` + hill(126, '#2f3d63', 14),
  sky: () => sky('#7fc8ff', '#d9f1ff') + sun(272, 36) + cloud(20, 30) + cloud(150, 70, 1.2) + cloud(240, 110, .8),
  space: () => sky('#0d0f2b', '#2a1d55') + stars(40) + `<circle cx="40" cy="150" r="70" fill="#3f7fd6" ${S}/><path d="M10 110q20 10 30-6t30 12" fill="none" stroke="#7fd36a" stroke-width="8"/>` + `<circle cx="276" cy="34" r="12" fill="#ffcf6b" ${S}/>`,
  office: () => sky('#f3ead7', '#e7dbc2') + `<rect x="18" y="24" width="70" height="50" fill="#bfe3ff" ${S}/><path d="M53 24v50M18 49h70" ${S}/><rect x="230" y="30" width="70" height="44" fill="#fff" ${S}/><path d="M240 64l14-14 12 8 20-20" fill="none" stroke="#c0502e" stroke-width="3"/>` + ground(128, '#b48a5a'),
  lab: () => sky('#e8f4f2', '#d4ebe6') + `<rect x="16" y="40" width="80" height="8" fill="#9aa" ${S}/><path d="M30 40v-16h10v16M60 40l-6-20h14l-6 20" fill="#bdf" ${S}/>` + `<rect x="230" y="30" width="72" height="54" fill="#fff" ${S}/><text x="266" y="64" text-anchor="middle" font-size="18" font-family="monospace" fill="${INK}">E=?</text>` + ground(128, '#cfd8dc'),
  studio: () => sky('#2a3d66', '#1b2744') + `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#SKY)"/><circle cx="40" cy="30" r="40" fill="rgba(255,240,180,.25)"/><circle cx="280" cy="30" r="40" fill="rgba(255,240,180,.25)"/>` + `<rect x="60" y="118" width="200" height="40" rx="6" fill="#c0392b" ${S}/><rect x="70" y="126" width="180" height="8" fill="#ffd75e"/>`,
  festival: () => sky('#9bd4ff', '#eaf7ff') + `<path d="M0 22Q160 60 320 22" fill="none" ${S}/>` + Array.from({length: 9}, (_, i) => { const x = 16 + i * 36, y = 24 + Math.sin(i / 8 * Math.PI) * 18; return `<path d="M${x - 9} ${y}L${x + 9} ${y}L${x} ${y + 18}z" fill="${['#e74c3c', '#f1c40f', '#3498db', '#2ecc71'][i % 4]}" ${S}/>`; }).join('') + ground(126, '#c8e6a0'),
  history: () => sky('#e9d8b0', '#d9c08c') + `<path d="M20 140V70h70v70M30 70v70M45 70v70M60 70v70M75 70v70M14 70h82l-41-22z" fill="#efe3c6" ${S}/>` + hill(134, '#c4a86c', 6),
  home: () => sky('#ffe9d2', '#f7d9b8') + `<rect x="20" y="26" width="60" height="50" fill="#bfe3ff" ${S}/><path d="M50 26v50M20 51h60" ${S}/><path d="M236 70h70v34h-70zM246 104v20M296 104v20" fill="#d98c5f" ${S}/>` + ground(128, '#c79a6b'),
  park: () => sky('#97d6ff', '#e5f6ff') + sun(42, 32) + hill(122, '#8fd16a', 10) + `<path d="M270 126V86" ${S}/><circle cx="270" cy="74" r="26" fill="#4caf50" ${S}/><path d="M18 120h70M28 120v-14h50v14" fill="none" ${S}/>`,
};
const SLOTS = [[64, 118, -10], [256, 116, 8], [258, 52, 6], [66, 54, -6]];
let uid = 0;
function art(spec, opts = {}) {
  const [scene, main, ...props] = spec || [];
  const id = 'a' + (uid++);
  const bg = (SCENES[scene] || SCENES.field)().replace(/id="SKY"/g, `id="${id}"`).replace(/url\(#SKY\)/g, `url(#${id})`);
  const items = props.slice(0, 4).map((e, i) => { const [x, y, r] = SLOTS[i]; return `<text x="${x}" y="${y}" font-size="34" text-anchor="middle" dominant-baseline="central" transform="rotate(${r} ${x} ${y})">${e}</text>`; }).join('');
  const hero = main ? `<ellipse cx="160" cy="146" rx="44" ry="8" fill="rgba(0,0,0,.18)"/><g class="bob"><text x="160" y="98" font-size="78" text-anchor="middle" dominant-baseline="central">${main}</text></g>` : '';
  return `<svg class="art${opts.cls ? ' ' + opts.cls : ''}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">${bg}${items}${hero}</svg>`;
}
window.CardArt = art;
})();
