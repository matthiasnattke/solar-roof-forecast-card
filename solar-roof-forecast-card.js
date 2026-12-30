/* Solar Roof Forecast Card – solar roof with the hourly forecast for today and tomorrow and the best time for big appliances.
   All Home Assistant languages, follows the user's language.  MIT License – see LICENSE */
const SRF_VERSION = '1.1.0';
// English and German are built in. All other languages of Home Assistant are in solar-roof-forecast-card-lang.js (made from translations/*.json) and are loaded when needed.
const SRF_ALIAS = { 'es-419': 'es', gsw: 'de', nn: 'nb', no: 'nb' };
const SRF_CODES = ['af', 'ar', 'bg', 'bn', 'bs', 'ca', 'cs', 'cy', 'da', 'el', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fr', 'fy', 'ga', 'gl', 'he', 'hi', 'hr', 'hu', 'hy', 'id', 'is', 'it', 'ja', 'ka', 'ko', 'lb', 'lt', 'lv', 'mk', 'ml', 'ms', 'nb', 'nl', 'pl', 'pt', 'pt-BR', 'ro', 'ru', 'sk', 'sl', 'sq', 'sr', 'sr-Latn', 'sv', 'ta', 'te', 'th', 'tr', 'uk', 'ur', 'vi', 'zh-Hans', 'zh-Hant'];
const SRF_CARDS = new Set(), SRF_WAIT = {};
const SRF_LOAD = (l) => {
  if (SRF_WAIT[l]) return;
  SRF_WAIT[l] = import(new URL('./solar-roof-forecast-card-lang.js?v=' + SRF_VERSION, import.meta.url)).then((m) => {
    const x = m.load(l); if (!x) return;
    SRF_FORM[l] = x.SRF_FORM; SRF_I18N[l] = x.SRF_I18N;
    SRF_CARDS.forEach((ref) => { const c = ref.deref(); if (!c) { SRF_CARDS.delete(ref); return; } const h = c._hass || c._h; if (h) { c._sig = null; c.hass = h; } });
  }).catch((e) => console.warn('solar-roof-forecast-card: language file not loaded, texts stay in English', e));
};
const SRF_LANG = (h) => {
  const w = String((h && ((h.locale && h.locale.language) || h.language)) || 'en'), l = SRF_ALIAS[w] || (SRF_CODES.includes(w) ? w : w.split('-')[0]);
  if (SRF_I18N[l]) return l;
  if (SRF_CODES.includes(l)) SRF_LOAD(l);
  return 'en';
};
const SRF_I18N = {
  en: {
    title: "Solar power",
    pill: "Forecast, not measured",
    measured: "Measured power",
    now: "Power now",
    today: "Expected today",
    remaining: "Still to come today",
    tomorrow: "Expected tomorrow",
    peak_today: "Peak today",
    peak_tomorrow: "Peak tomorrow",
    hint: "Yield per hour in kWh, tap an hour",
    nof: "No hourly forecast available",
    loading: "Loading …",
    nowl: "now",
    best: "Most sun {0}",
    good: "good for the washing machine or dishwasher",
    days: "Forecasts of the last days",
    more: "Tomorrow about {0} more than today",
    less: "Tomorrow about {0} less than today",
    same: "Tomorrow about the same as today",
    set: "Sunset {0}",
    rise: "Sunrise {0}",
  },
  de: {
    title: "Solarstrom",
    pill: "Prognose, nicht gemessen",
    measured: "Gemessene Leistung",
    now: "Leistung jetzt",
    today: "Heute erwartet",
    remaining: "Heute noch offen",
    tomorrow: "Morgen erwartet",
    peak_today: "Spitze heute",
    peak_tomorrow: "Spitze morgen",
    hint: "Ertrag je Stunde in kWh, Stunde antippen",
    nof: "Keine Stundenprognose verfügbar",
    loading: "Prognose wird geladen …",
    nowl: "jetzt",
    best: "Meiste Sonne {0}",
    good: "gut für Wasch- oder Spülmaschine",
    days: "Prognosen der letzten Tage",
    more: "Morgen etwa {0} mehr als heute",
    less: "Morgen etwa {0} weniger als heute",
    same: "Morgen ähnlich wie heute",
    set: "Sonnenuntergang {0}",
    rise: "Sonnenaufgang {0}",
  },
};
// Labels of the visual editor follow the language of the Home Assistant user.
const SRF_UI = (o) => { const el = document.querySelector('home-assistant'); return o[SRF_LANG(el && el.hass)]; };
const SRF_FORM = {
  en: {
    title: "Title",
    power: "Measured power",
    kwp: "Installed power in kWp",
    sensors: "Choose entities yourself",
    now: "Power now",
    next_hour: "Power in one hour",
    today: "Expected today",
    remaining: "Still to come today",
    tomorrow: "Expected tomorrow",
    peak_today: "Peak today",
    peak_tomorrow: "Peak tomorrow",
  },
  de: {
    title: "Titel",
    power: "Gemessene Leistung",
    kwp: "Installierte Leistung in kWp",
    sensors: "Entitäten selbst wählen",
    now: "Leistung jetzt",
    next_hour: "Leistung in einer Stunde",
    today: "Heute erwartet",
    remaining: "Heute noch offen",
    tomorrow: "Morgen erwartet",
    peak_today: "Spitze heute",
    peak_tomorrow: "Spitze morgen",
  },
};
// Numbers and times follow the user's Home Assistant profile (number format, 12/24 hours).
let SRF_F = { n: 'en', t: {} }, SRF_L = null;
const SRF_SYNC = (h) => {
  const l = (h && h.locale) || null; if (!l || l === SRF_L) return; SRF_L = l;
  const num = { comma_decimal: 'en-US', decimal_comma: 'de', space_comma: 'fr', quote_decimal: 'de-CH', system: undefined }, f = l.number_format in num ? num[l.number_format] : l.language || 'en';
  let n = f; try { new Intl.NumberFormat(f); } catch (e) { n = 'en'; }
  SRF_F = { n, t: l.time_format === '12' ? { hour: 'numeric', hour12: true } : l.time_format === '24' ? { hourCycle: 'h23' } : {} };
};
// Accessibility: keyboard operation, names for screen readers, visible focus, no motion when the system asks for it.
const SRF_A11Y = (card, o) => {
  if (!card._i18n) { card._i18n = true; SRF_CARDS.add(new WeakRef(card)); }
  const root = card.shadowRoot; if (!root || root._a11y) return; root._a11y = true;
  try { const s = new CSSStyleSheet(); s.replaceSync('@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}svg{direction:ltr}:is(button,a,input,select,[tabindex]):focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}'); root.adoptedStyleSheets = [...root.adoptedStyleSheets, s]; } catch (e) { /* old browser */ }
  const all = (q) => (q ? [...root.querySelectorAll(q)] : []), set = (e, k, v) => { if (v && !e.hasAttribute(k)) e.setAttribute(k, v); }, txt = (e) => (e ? e.textContent.replace(/\s+/g, ' ').trim() : '');
  const foc = () => all('button,a[href],input,select,[tabindex="0"]');
  // Name of a field or group: the label in front of it; for a switch the chosen side.
  const before = (e) => { for (let n = e; n && n !== root; n = n.parentNode) for (let p = n.previousElementSibling; p; p = p.previousElementSibling) if (p.matches(o.label)) return txt(p.querySelector('.on') || p); return ''; };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  let last = null;
  // Right-to-left languages: a number and its unit stay together and in their order.
  const ltr = () => {
    if (getComputedStyle(card).direction !== 'rtl') return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode);
    const unit = '(?:°[CF]?|%|mph|km\\/h|m\\/s|kn|Bft|mm|cm|in|hPa|mbar|inHg|mmHg|kPa|psi|kg|g|AM|PM|min|h|s)(?:\\/h)?(?![A-Za-z])(?:\\s?\\/\\s?3\\s?h)?', num = '\\d(?:[\\d.,:/–]*\\d)?'; const re = new RegExp(`(?<![\\w.,])(?:[-+−]?${num}\\s?${unit}|[-+−]${num})|°[CF]`, 'g');
    l.forEach((n) => { if (/[\d°]/.test(n.data) && !n.data.includes('\u2066') && !n.parentNode.closest('style,svg,option')) n.data = n.data.replace(re, '\u2066$&\u2069'); });
  };
  const run = () => {
    ltr();
    all(o.keys).forEach((e) => { if (!e.matches('button,a')) { set(e, 'tabindex', '0'); set(e, 'role', 'button'); } });
    all(o.toggles).forEach((e) => set(e, 'aria-pressed', String(e.classList.contains('on'))));
    all(o.hide).forEach((e) => set(e, 'aria-hidden', 'true'));
    all(o.alert).forEach((e) => set(e, 'role', 'alert'));
    if (o.label) { all('input:not([type=checkbox]),select').forEach((e) => set(e, 'aria-label', before(e))); all(o.groups).forEach((e) => { set(e, 'role', 'group'); set(e, 'aria-label', before(e)); }); }
    all('svg').forEach((e) => { const n = o.svg ? o.svg(e, txt, card) : ''; if (n) { set(e, 'role', 'img'); set(e, 'aria-label', n); } else if (!e.hasAttribute('role')) set(e, 'aria-hidden', 'true'); });
    if (o.more) o.more(root, set, card);
    if (calm) all('animate,animateTransform,animateMotion').forEach((e) => e.remove());
    // The card is redrawn on updates: give the focus back to the same control.
    if (last && !last.el.isConnected && !root.activeElement) { const n = foc()[last.i]; if (n && n.tagName === last.el.tagName) setTimeout(() => { if (n.isConnected && !root.activeElement) n.focus({ preventScroll: true }); }); else last = null; }
  };
  root.addEventListener('focusin', (e) => { last = { el: e.target, i: foc().indexOf(e.target) }; });
  root.addEventListener('focusout', (e) => { const el = e.target; setTimeout(() => { if (last && last.el === el && el.isConnected) last = null; }); });
  root.addEventListener('keydown', (e) => { const t = e.target; if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && o.keys && t.matches(o.keys) && !t.matches('button,a')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true, composed: true })); } });
  new MutationObserver(run).observe(root, { childList: true });  new MutationObserver(ltr).observe(root, { childList: true, subtree: true }); run();
};
const SRF_FILL = (s, ...a) => a.reduce((t, v, i) => t.split(`{${i}}`).join(v), s);
const SRF_ESC = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const SRF_OK = (s) => !!s && !['unknown', 'unavailable', ''].includes(s.state);
const SRF_NUM = (h, id) => { const s = id && h.states[id], v = SRF_OK(s) ? parseFloat(s.state) : NaN; return Number.isFinite(v) ? v : null; };
// All entities of the same device, without hidden ones.
// State and name in the user's language, as Home Assistant itself shows them.
const SRF_NF = (v, d = 0) => (v == null ? '–' : Number(v).toLocaleString(SRF_F.n, { maximumFractionDigits: d }));
const SRF_LOC = (h) => { const l = (h.locale && h.locale.language) || h.language || 'en'; try { new Intl.DateTimeFormat(l); return l; } catch (e) { return 'en'; } };
const SRF_CLOCK = (h, t) => { const l = SRF_LOC(h), h12 = new Intl.DateTimeFormat(l, { hour: 'numeric', ...SRF_F.t }).resolvedOptions().hour12; return new Date(t).toLocaleTimeString(l, { hour: h12 ? 'numeric' : '2-digit', minute: '2-digit', ...SRF_F.t }); };
// Right-to-left languages: number and unit stay together in their order.
const SRF_U = (t) => `\u2066${t}\u2069`;
const SRF_FORMOF = (schema) => { const T = SRF_UI(SRF_FORM); return { schema: schema(T), computeLabel: (s) => T[s.name] || s.title || '' }; };
const SRF_CSS = `ha-card{display:block;padding:16px;container-type:inline-size;box-sizing:border-box;--mut:var(--secondary-text-color,#666);--fg:var(--primary-text-color,#212121);--line:var(--divider-color,#ddd);--soft:color-mix(in srgb,var(--fg) 8%,transparent);color:var(--fg)}
.hd{display:flex;justify-content:space-between;align-items:baseline;gap:4px 12px;flex-wrap:wrap}.ti{font-size:19px;overflow-wrap:anywhere}.mu{font-size:13px;color:var(--mut);overflow-wrap:anywhere}
button{font:inherit;font-size:13px;border:0;border-radius:99px;padding:7px 14px;min-height:34px;cursor:pointer;background:var(--soft);color:var(--fg)}button:disabled{cursor:default;opacity:.6}
svg text{font-family:inherit}`;
// Keys of Forecast.Solar, Solcast, Open-Meteo Solar Forecast and similar integrations; several roof areas are added up.
const srfKeys = { now: /power_production_now|power_now$/, next_hour: /power_production_next_hour|power_now_1h|power_in_1_hour/, today: /energy_production_today$|forecast_today$/, remaining: /energy_production_today_remaining|remaining_today|today_remaining/, tomorrow: /energy_production_tomorrow$|forecast_tomorrow$/, peak_today: /power_highest_peak_time_today|peak_time_today/, peak_tomorrow: /power_highest_peak_time_tomorrow|peak_time_tomorrow/ };
class SolarRoofForecastCard extends HTMLElement {
  static getStubConfig() { return {}; }
  static getConfigForm() {
    const E = { entity: { filter: { domain: 'sensor' } } };
    return SRF_FORMOF((T) => [
      { name: 'title', selector: { text: {} } }, { type: 'grid', name: '', schema: [{ name: 'power', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } }, { name: 'kwp', selector: { number: { mode: 'box', min: 0.1, max: 1000, step: 0.1 } } }] },
      { type: 'expandable', name: '', title: T.sensors, schema: Object.keys(srfKeys).map((name) => ({ name, selector: E })) },
    ]);
  }
  setConfig(c) {
    this._c = c || {}; this._sig = null; this._f = null; this._hist = []; this._sel = null; this._lT = 0; this._uid = 's' + Math.random().toString(36).slice(2); if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    SRF_A11Y(this, { svg: (e, t, card) => (e.classList.contains('pic') ? card._label : e.classList.contains('fc') ? card._say : card._old) });
  }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 'full', rows: 'auto', min_columns: 6 }; }
  _ids(h) { const c = this._c, l = Object.keys(h.entities || {}).filter((i) => i.startsWith('sensor.') && h.states[i] && /solar|solcast|forecast/.test(String(h.entities[i].platform || ''))); return Object.fromEntries(Object.entries(srfKeys).map(([k, re]) => [k, c[k] ? [String(c[k])] : l.filter((i) => re.test(h.entities[i].translation_key || i.split('.')[1]))])); }
  _sum(k) { const h = this._hass, v = this._i[k].map((i) => { const n = SRF_NUM(h, i); return n == null ? null : n * ({ kW: 1000, MW: 1e6, Wh: 0.001, MWh: 1000 }[h.states[i].attributes.unit_of_measurement] || 1); }).filter((x) => x != null); return v.length ? v.reduce((a, b) => a + b, 0) : null; }
  set hass(h) {
    if (!h) return; SRF_SYNC(h); this._hass = h; this._i = this._ids(h);
    const sig = SRF_LANG(h) + [this._c.power, 'sun.sun', ...Object.values(this._i).flat()].map((e) => (e && h.states[e] ? h.states[e].state : '-')).join('|') + new Date().getHours();
    if (Date.now() - this._lT > 18e5) { this._lT = Date.now(); this._load(); }
    if (sig !== this._sig) { this._sig = sig; this._render(); }
  }
  async _load() {
    const h = this._hass, ids = this._i.today;
    try { const r = await h.callWS({ type: 'energy/solar_forecast' }), w = {}; Object.values(r || {}).forEach((e) => Object.entries((e && e.wh_hours) || {}).forEach(([t, v]) => { const d = new Date(t); d.setMinutes(0, 0, 0); if (Number.isFinite(d.getTime()) && Number.isFinite(Number(v))) w[d.getTime()] = (w[d.getTime()] || 0) + Number(v); })); this._f = Object.keys(w).map((t) => ({ t: Number(t), wh: w[t] })).sort((a, b) => a.t - b.t); } catch (e) { this._f = []; }
    // The forecast has no long-term statistics: the last value of each day comes from the history.
    if (ids.length) try {
      const s = new Date(); s.setHours(0, 0, 0, 0); s.setDate(s.getDate() - 6); const r = await h.callWS({ type: 'history/history_during_period', start_time: s.toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false }), D = {};
      ids.forEach((id) => { const o = {}, f = ((h.states[id] || {}).attributes || {}).unit_of_measurement === 'Wh' ? 0.001 : 1; ((r && r[id]) || []).forEach((x) => { const v = parseFloat(x.s), t = (x.lu || x.lc) * 1000; if (Number.isFinite(v) && Number.isFinite(t)) o[new Date(t).setHours(0, 0, 0, 0)] = v * f; }); Object.keys(o).forEach((k) => { D[k] = (D[k] || 0) + o[k]; }); });
      this._hist = Object.keys(D).map((k) => ({ t: Number(k), v: D[k] })).sort((a, b) => a.t - b.t).slice(-7);
    } catch (e) { this._hist = []; }
    this._render();
  }

  _roof(up, lvl, W, line) {
    const u = this._uid, pc = `rgb(${Math.round(30 + 40 * lvl)},${Math.round(70 + 80 * lvl)},${Math.round(125 + 110 * lvl)})`, live = lvl > 0.05;
    let s = `<defs><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${up ? (lvl > 0.35 ? '#6cb8f0' : '#a9c4d8') : '#141e33'}"/><stop offset="1" stop-color="${up ? '#e9f4fb' : '#33435c'}"/></linearGradient><radialGradient id="${u}g"><stop offset="0" stop-color="#ffdd5a" stop-opacity=".9"/><stop offset="1" stop-color="#ffdd5a" stop-opacity="0"/></radialGradient></defs><rect width="340" height="150" fill="url(#${u}s)"/>`;
    if (up) {
      s += `<circle cx="276" cy="38" r="${(26 + 22 * lvl).toFixed(0)}" fill="url(#${u}g)"/><circle cx="276" cy="38" r="15" fill="#ffd95a" opacity="${(0.55 + 0.45 * lvl).toFixed(2)}"/>`;
      if (lvl > 0.08) s += `<g class="ry" stroke="#ffd95a" stroke-width="2" stroke-linecap="round" opacity="${(0.4 + 0.6 * lvl).toFixed(2)}">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, q = (r) => `${(276 + r * Math.cos(a)).toFixed(1)},${(38 + r * Math.sin(a)).toFixed(1)}`; return `<path d="M${q(21)}L${q(27 + 6 * lvl)}"/>`; }).join('')}</g>`;
      if (lvl < 0.25) s += '<g fill="#fff" opacity=".85"><ellipse cx="250" cy="48" rx="26" ry="9"/><ellipse cx="270" cy="54" rx="22" ry="8"/></g>';
    } else s += '<circle cx="276" cy="36" r="11" fill="#f2efd8"/><circle cx="281" cy="32" r="9.5" fill="#141e33"/>' + [[40, 74], [96, 60], [190, 18], [210, 34], [318, 70]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="1.2" fill="#fff" opacity=".8"/>`).join('');
    s += `<path d="M0,132H340V150H0Z" fill="${up ? '#6f9a4e' : '#27402a'}"/><rect x="34" y="96" width="150" height="40" fill="${up ? '#d9d2c5' : '#6d6a66'}"/><path d="M22,98L52,48H166L196,98Z" fill="${up ? '#8e4f3a' : '#4b2d24'}"/><rect x="204" y="106" width="104" height="30" fill="${up ? '#8b9198' : '#4a4f56'}"/><path d="M198,108L214,80H298L314,108Z" fill="${up ? '#4a4f57' : '#2b2f35'}"/><g fill="${pc}" stroke="#16304d" stroke-width=".7">`;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) s += `<path d="M${(60 - r * 8.6 + k * (17 + r * 2.9)).toFixed(1)},${54 + r * 14}h${(15 + r * 2.9).toFixed(1)}l-3.6,12h${(-17.9 - r * 2.9).toFixed(1)}Z"${live ? ` class="pv" style="animation-delay:${((r + k) * 0.18).toFixed(2)}s"` : ''}/>`;
    for (let k = 0; k < 5; k++) s += `<path d="M${221 + k * 15.5},84h13.5l3,20h-19.5Z"${live ? ` class="pv" style="animation-delay:${(k * 0.2).toFixed(2)}s"` : ''}/>`;
    return `<svg viewBox="0 0 340 150" class="pic">${s}</g><rect x="62" y="108" width="16" height="20" fill="${up ? '#9fc4dc' : '#ffe082'}"/><rect x="100" y="108" width="16" height="28" fill="#5a3d28"/><rect x="138" y="108" width="16" height="20" fill="${up ? '#9fc4dc' : '#2b3138'}"/><text x="14" y="26" font-size="24" font-weight="700" fill="${up ? '#1d2b3a' : '#fff'}">${W}</text><text x="14" y="40" font-size="10" fill="${up ? '#2b3a49' : '#cfd8e3'}">${line}</text></svg>`;
  }
  _chart(F, d1, d2, mx, T) {
    const h = this._hass, loc = SRF_LOC(h), H = 36e5, x0 = 26, cw = 154, hr = (t, i) => (t - (i ? d1 : this._d0)) / H, X = (t, i) => x0 + i * cw + (hr(t, i) - 4) / 18 * cw, Y = (v) => 104 - 86 * v / mx, now = Date.now(), days = [F.filter((x) => x.t >= this._d0 && x.t < d1), F.filter((x) => x.t >= d1 && x.t < d2)], rel = this._rel;
    const area = (l, i) => { const p = l.filter((x) => hr(x.t, i) >= 4 && hr(x.t, i) <= 22); return p.length < 2 ? '' : `M${X(p[0].t, i).toFixed(1)},104${p.map((x) => `L${X(x.t, i).toFixed(1)},${Y(x.wh).toFixed(1)}`).join('')}L${X(p[p.length - 1].t, i).toFixed(1)},104Z`; }, nX = X(now, 0), hour = (n) => new Date(2000, 0, 1, n).toLocaleTimeString(loc, { hour: 'numeric', ...(SRF_F.t.hour12 ? { hour12: true } : { hourCycle: 'h23' }) }).replace(/[^\d\p{L}\s].*$/u, '').replace(/\s.*$/, '');
    const say = (x) => `${new Date(x.t).toLocaleDateString(loc, { weekday: 'long' })} ${SRF_CLOCK(h, x.t)}–${SRF_CLOCK(h, x.t + H)}: ≈ ${SRF_NF(x.wh / 1000, 2)} kWh`, sel = F.find((x) => x.t === this._sel); this._say = days.map((l, i) => `${rel(i)}: ${l.filter((x) => x.wh > 0).map((x) => `${SRF_CLOCK(h, x.t)} ${SRF_NF(x.wh / 1000, 1)} kWh`).join(', ')}`).join('. ');
    const s = [0, 0.5, 1].map((f) => `<path d="M${x0},${Y(mx * f).toFixed(1)}H334" class="gl"/><text x="${x0 - 3}" y="${(Y(mx * f) + 3).toFixed(1)}" text-anchor="end">${SRF_NF(mx * f / 1000, 1)}</text>`).join('') + `<path d="${area(days[0], 0)}" fill="#f2b632" opacity=".85"/><path d="${area(days[1], 1)}" fill="#f2b632" fill-opacity=".45" stroke="#d9a01f" stroke-dasharray="3 3"/>`
      + (nX > x0 && nX < x0 + cw ? `<rect x="${x0}" y="14" width="${(nX - x0).toFixed(1)}" height="90" fill="var(--card-background-color,#fff)" opacity=".5"/><path d="M${nX.toFixed(1)},12V104" stroke="#e8562f" stroke-width="1.4"/><text x="${nX.toFixed(1)}" y="9" text-anchor="middle">${T.nowl}</text>` : '')
      + days.map((l, i) => { const p = l.reduce((m, x) => (!m || x.wh > m.wh ? x : m), null); return p && p.wh > 0 ? `<circle cx="${X(p.t + H / 2, i).toFixed(1)}" cy="${(Y(p.wh) - 1).toFixed(1)}" r="2.6" fill="#b4530a"/><text x="${X(p.t + H / 2, i).toFixed(1)}" y="${(Y(p.wh) - 6).toFixed(1)}" text-anchor="middle" class="f">${SRF_NF(p.wh / 1000, 1)} kWh</text>` : ''; }).join('') + `<path d="M${x0 + cw},10V112" class="gl" stroke-dasharray="2 3"/>`
      + [0, 1].map((i) => [6, 9, 12, 15, 18].map((n) => `<text x="${(x0 + i * cw + (n - 4) / 18 * cw).toFixed(1)}" y="114" text-anchor="middle">${SRF_ESC(hour(n))}</text>`).join('') + `<text x="${x0 + i * cw + cw / 2}" y="127" text-anchor="middle" class="f d">${SRF_ESC(rel(i))}${this._sumd[i] == null ? '' : ` · ${SRF_NF(this._sumd[i], 1)} kWh`}</text>`).join('')
      + days.map((l, i) => l.filter((x) => hr(x.t, i) >= 4 && hr(x.t, i) < 22).map((x) => `<rect data-t="${x.t}" x="${X(x.t, i).toFixed(1)}" y="10" width="${(cw / 18).toFixed(1)}" height="96" class="hit${sel === x ? ' on' : ''}"/>`).join('')).join('');
    return `<svg viewBox="0 0 340 132" class="ch fc">${s}</svg><div class="mu">${sel ? `<b>${SRF_ESC(say(sel))}</b>` : T.hint}</div>`;
  }

  _render() {
    if (!this._hass) return; const h = this._hass, c = this._c, T = SRF_I18N[SRF_LANG(h)], esc = SRF_ESC, loc = SRF_LOC(h), S = (k) => this._sum(k), now = new Date(), D = (n) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d.getTime(); }, d0 = this._d0 = D(0), d1 = D(1), d2 = D(2), F = this._f || [];
    this._rel = (i) => { try { return new Intl.RelativeTimeFormat(loc, { numeric: 'auto' }).format(i, 'day'); } catch (e) { return new Date(D(i)).toLocaleDateString(loc, { weekday: 'long' }); } };
    const mp = SRF_NUM(h, c.power), real = c.power && mp != null ? mp * ({ kW: 1000, MW: 1e6 }[h.states[c.power].attributes.unit_of_measurement] || 1) : null, W = real != null ? Math.max(0, real) : S('now'), nh = S('next_hour'), today = S('today'), rem = S('remaining'), tom = S('tomorrow'), sun = h.states['sun.sun'], up = sun ? sun.state === 'above_horizon' : W > 0, sa = (sun && sun.attributes) || {};
    const two = F.filter((x) => x.t >= d0 && x.t < d2), mx = Math.max(100, ...two.map((x) => x.wh)), kwp = Number(c.kwp) > 0 ? Number(c.kwp) * 1000 : Math.max(mx, W || 0, 1), lvl = Math.max(0, Math.min(1, (W || 0) / kwp)), P = (v) => SRF_U(v >= 10000 ? `${SRF_NF(v / 1000, 1)} kW` : `${SRF_NF(v)} W`), E = (v) => SRF_U(`${SRF_NF(v, 1)} kWh`), title = c.title != null ? c.title : T.title;
    const line = `${esc(real != null ? T.measured : T.now)}${nh == null ? '' : ` · +1 h: ${P(nh)}`}`; this._label = `${title}: ${real != null ? T.measured : T.now} ${W == null ? '–' : P(W)}`;
    this._sumd = [today, tom]; const time = (k) => { const t = this._i[k].map((i) => (SRF_OK(h.states[i]) ? new Date(h.states[i].state).getTime() : NaN)).filter(Number.isFinite); return t.length ? SRF_CLOCK(h, t[0]) : null; }, cells = [[today, T.today, E], [rem, T.remaining, E], [tom, T.tomorrow, E], [time('peak_today'), T.peak_today, esc]].filter((x) => x[0] != null);
    // Two hours in a row with the most sun, for machines that need a lot of power.
    const best = (a, b, from, i) => { const l = F.filter((x) => x.t >= a && x.t < b && x.t + 36e5 > from); let m = null; for (let k = 0; k + 1 < l.length; k++) { const v = l[k].wh + l[k + 1].wh; if (!m || v > m.v) m = { v, t: l[k].t }; } return m && m.v > 200 ? `<div class="a"><span aria-hidden="true">${i ? '📅' : '🧺'}</span><div><b>${SRF_FILL(T.best, esc(this._rel(i)))}</b>${SRF_CLOCK(h, m.t)}–${SRF_CLOCK(h, m.t + 72e5)} · ≈ ${E(m.v / 1000)} · ${T.good}</div></div>` : ''; }, tips = best(d0, d1, now.getTime(), 0) + best(d1, d2, 0, 1);
    const cmp = today > 0 && tom != null ? (tom > today * 1.1 ? SRF_FILL(T.more, SRF_U(`${SRF_NF((tom / today - 1) * 100)} %`)) : tom < today * 0.9 ? SRF_FILL(T.less, SRF_U(`${SRF_NF((1 - tom / today) * 100)} %`)) : T.same) : '', pt = time('peak_tomorrow'), ok = (t) => t && Number.isFinite(new Date(t).getTime()), foot = [cmp, up && ok(sa.next_setting) ? SRF_FILL(T.set, SRF_CLOCK(h, sa.next_setting)) : ok(sa.next_rising) ? SRF_FILL(T.rise, SRF_CLOCK(h, sa.next_rising)) : '', pt ? `${T.peak_tomorrow} ${pt}` : ''].filter(Boolean).join(' · ');
    const R = this._hist, mh = Math.max(1, ...R.map((x) => x.v)), wd = (t) => new Date(t).toLocaleDateString(loc, { weekday: 'short' }); this._old = `${T.days}: ${R.map((x) => `${wd(x.t)} ${SRF_NF(x.v, 1)} kWh`).join(', ')}`;
    const hist = R.length > 2 ? `<div class="sh">${T.days}</div><svg viewBox="0 0 340 68" class="ch">${R.map((x, i) => { const w = 320 / R.length, X = 10 + i * w, b = 38 * x.v / mh; return `<rect x="${X.toFixed(1)}" y="${(52 - b).toFixed(1)}" width="${(w - 8).toFixed(1)}" height="${Math.max(1, b).toFixed(1)}" rx="4" fill="#f2b632" opacity="${i === R.length - 1 ? 1 : 0.6}"/><text x="${(X + w / 2 - 4).toFixed(1)}" y="${(48 - b).toFixed(1)}" text-anchor="middle" class="f">${SRF_NF(x.v, 1)}</text><text x="${(X + w / 2 - 4).toFixed(1)}" y="64" text-anchor="middle">${esc(wd(x.t))}</text>`; }).join('')}</svg>` : '';
    this.shadowRoot.innerHTML = `<style>${SRF_CSS}
.hd{align-items:center}.pl{font-size:12.5px;padding:3px 10px;border-radius:99px;background:var(--soft)}.pic{display:block;width:100%;height:auto;margin-top:8px;border-radius:14px}.pv{animation:pv 2.4s ease-in-out infinite}@keyframes pv{50%{filter:brightness(1.35)}}.ry{transform-origin:276px 38px;animation:ry 24s linear infinite}@keyframes ry{to{transform:rotate(360deg)}}
.ch{display:block;width:100%;height:auto;margin-top:10px}.ch text{font-size:8px;fill:var(--mut)}.ch .f{fill:var(--fg)}.ch .d{font-size:9.5px;font-weight:700}.gl{stroke:var(--line)}.hit{fill:transparent;cursor:pointer}.hit.on{fill:#e8562f;fill-opacity:.18}.mu b{color:var(--fg)}.sh{font-size:14px;font-weight:600;margin-top:14px}
.kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-top:10px}.kp div{background:var(--soft);border-radius:10px;padding:7px 4px;text-align:center}.kp b{display:block;font-size:15px}.kp span{font-size:12px;overflow-wrap:anywhere}.ad{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:6px;margin:10px 0 6px}.a{display:flex;gap:8px;align-items:center;border-radius:12px;padding:8px 11px;font-size:13px;background:color-mix(in srgb,#f2b632 18%,transparent)}.a b{display:block}.a>span{font-size:18px}
</style><ha-card><div class="hd">${title === '' ? '<span></span>' : `<div class="ti">${esc(title)}</div>`}${real == null ? `<span class="pl">${T.pill}</span>` : ''}</div>${this._roof(up, lvl, W == null ? '–' : P(W), line)}
${cells.length ? `<div class="kp">${cells.map(([v, l, f]) => `<div><b>${f(v)}</b><span>${l}</span></div>`).join('')}</div>` : ''}${two.length ? this._chart(F, d1, d2, mx, T) : `<div class="mu">${this._f ? T.nof : T.loading}</div>`}${tips ? `<div class="ad">${tips}</div>` : ''}${foot ? `<div class="mu">${foot}</div>` : ''}${hist}</ha-card>`;
    this.shadowRoot.querySelectorAll('[data-t]').forEach((e) => e.addEventListener('click', () => { const t = Number(e.dataset.t); this._sel = this._sel === t ? null : t; this._render(); }));
  }
}
if (!customElements.get('solar-roof-forecast-card')) customElements.define('solar-roof-forecast-card', SolarRoofForecastCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'solar-roof-forecast-card')) window.customCards.push({ type: 'solar-roof-forecast-card', name: 'Solar Roof Forecast Card', description: 'Solar roof with the hourly forecast for today and tomorrow and the best time for big appliances', preview: true, documentationURL: 'https://github.com/matthiasnattke/solar-roof-forecast-card', getEntitySuggestion: (h, id) => { const e = h && h.states && h.states[id] && h.entities && h.entities[id]; return e && id.startsWith('sensor.') && /solar|solcast|forecast/.test(String(e.platform || '')) && Object.values(srfKeys).some((re) => re.test(e.translation_key || id.split('.')[1])) ? { config: { type: 'custom:solar-roof-forecast-card' } } : null; } });
console.info(`%c SOLAR-ROOF-FORECAST-CARD %c ${SRF_VERSION} `, 'color:#fff;background:#b4530a;font-weight:700', 'color:#b4530a;background:#fff');
{ const el = document.querySelector('home-assistant'); if (el && el.hass) SRF_LANG(el.hass); }
