/*
 * jello-flux-energy-card  v1.3.0
 * Flux de energie pentru Home Assistant: invertoare cu string-uri PV, baterii, statii auto,
 * consumatori in arbore, prognoza solara, fundal meteo, editor vizual, actiuni per nod, mod compact.
 * Fara dependente externe.
 */
const VERSION = "1.3.0";

const COLORS = {
  solar: "#ffc83d",
  grid: "#5aa9ff",
  battery: "#3ddc97",
  ev: "#b794ff",
  home: "#3fe0e6",
  load: "#ff86b0",
  other: "#a3afbd",
};

const PALETTES = {
  weather: COLORS,
  dark: { solar: "#ffc83d", grid: "#5aa9ff", battery: "#3ddc97", ev: "#b794ff", home: "#3fe0e6", load: "#ff86b0", other: "#9aa5b4" },
  light: { solar: "#e69b00", grid: "#2f7fe0", battery: "#169a63", ev: "#7a4fd6", home: "#0e9aa7", load: "#d6406f", other: "#6b7686" },
  ha: { solar: "#f5a623", grid: "#3b8ff3", battery: "#2fbf7a", ev: "#9b6dff", home: "#19b5c2", load: "#ee5f8f", other: "#8a94a3" },
  neon: { solar: "#ffe600", grid: "#00b3ff", battery: "#00ff9d", ev: "#c77dff", home: "#00f0ff", load: "#ff2e93", other: "#8a84a8" },
};

const ICONS = {
  solar: "mdi:solar-power",
  grid: "mdi:transmission-tower",
  battery: "mdi:battery-high",
  ev: "mdi:car-electric",
  home: "mdi:home-lightning-bolt",
  load: "mdi:flash",
  other: "mdi:dots-horizontal-circle-outline",
};

/* ===== limbi: en (implicit) + ro ===== */
let NUM_LOCALE = "en";
const I18N = {
  en: {
    cond: { sunny: "Sunny", "clear-night": "Clear night", cloudy: "Cloudy", partlycloudy: "Partly cloudy", rainy: "Rain", pouring: "Heavy rain",
      snowy: "Snow", "snowy-rainy": "Sleet", fog: "Fog", lightning: "Thunderstorm", "lightning-rainy": "Thunderstorm with rain", hail: "Hail",
      windy: "Windy", "windy-variant": "Windy, cloudy", exceptional: "Extreme weather" },
    solar: "Solar", grid: "Grid", battery: "Battery", ev: "EV", home: "Home", other: "Other loads", string: "String",
    ofPeak: "of peak", sumStrings: "Σ strings", today: "Today", fcst: "Fcst.", import: "Import", export: "Export",
    charging: "charging", discharging: "discharging", idle: "idle", left: "left", fullIn: "full in", autonomy: "Autonomy",
    inSub: "{kw} in sub-loads", subCount: "{n} sub-loads", fcTitle: "Solar forecast",
    hourlyNA: "Hourly chart unavailable: add a solar forecast to the Energy dashboard.",
    consumer: "Consumer", subConsumer: "Sub-consumer", value: "Value", inverter: "Inverter", charger: "Charger",
    e_general: "General", e_home: "Home (hub)", e_solar: "Solar inverters", e_grid: "Grid", e_batteries: "Batteries", e_evs: "EV chargers",
    e_consumers: "Consumers (tree)", e_forecast: "Solar forecast",
    e_hintCompact: "Compact mode: a single column without animated lines, with arrows showing the flow direction.",
    e_hintHome: "Optional: without an entity, the home load is computed as sources minus outputs.",
    e_stringsH: "PV strings of this inverter", e_hintStrings: "If the inverter has no entity of its own, its power is the sum of its strings.",
    e_addString: "+ PV string", e_addInverter: "+ Inverter", e_addGrid: "+ Add grid", e_removeGrid: "✕ Remove grid",
    e_addBattery: "+ Battery", e_addCharger: "+ Charger", e_addConsumer: "+ Consumer", e_addSub: "+ Sub-consumer",
    e_subH: "Sub-consumers", e_hintSub: "Without its own entity, the power is the sum of its sub-consumers.",
    e_enableFc: "+ Enable forecast", e_disableFc: "✕ Disable forecast", e_valuesH: "Displayed values", e_addValue: "+ Value",
    e_hourlyH: "Hourly chart (optional)",
    importedToday: "Imported", exportedToday: "Exported",
    e_themeWeather: "Weather sky (full-colour live background)", e_themeDark: "Dark", e_themeLight: "Light", e_themeHa: "Home Assistant theme", e_themeNeon: "Neon",
    e_appearance: "Appearance", e_skyFull: "Full day / night sky (original look)", e_skyTint: "Subtle tint over the theme background", e_skyOff: "None (plain theme background)",
    e_hintTheme: "The theme styles the cards; the sky behind them follows the weather, day and night (sun, moon, stars, clouds, rain, snow).",
    e_colors: "Accent colors", e_hintColors: "Any CSS color, e.g. #ffc83d. Empty = theme default.",
    e_hintHourly: "Forecast.Solar does not expose hourly values as a sensor: tick “Use forecast from the Energy dashboard”. Alternatively: entity + attribute with hourly values.",
    e_actions: "Tap / hold actions",
    e_modeAuto: "Automatic (compact on phones)", e_modeFull: "Always full", e_modeCompact: "Always compact", e_langAuto: "Automatic (Home Assistant language)",
  },
  ro: {
    cond: { sunny: "Senin", "clear-night": "Noapte senină", cloudy: "Înnorat", partlycloudy: "Parțial noros", rainy: "Ploaie", pouring: "Ploaie torențială",
      snowy: "Ninsoare", "snowy-rainy": "Lapoviță", fog: "Ceață", lightning: "Furtună", "lightning-rainy": "Furtună cu ploaie", hail: "Grindină",
      windy: "Vânt", "windy-variant": "Vânt și nori", exceptional: "Vreme extremă" },
    solar: "Solar", grid: "Rețea", battery: "Baterie", ev: "Mașină", home: "Consum casă", other: "Alte consumuri", string: "String",
    ofPeak: "din vârf", sumStrings: "Σ string-uri", today: "Azi", fcst: "Prog.", import: "Import", export: "Export",
    charging: "se încarcă", discharging: "se descarcă", idle: "în repaus", left: "rămas", fullIn: "plin în", autonomy: "Autonomie",
    inSub: "{kw} în sub-consumatori", subCount: "{n} sub-consumatori", fcTitle: "Prognoză solară",
    hourlyNA: "Grafic orar indisponibil: adaugă prognoza solară în Energy dashboard.",
    consumer: "Consumator", subConsumer: "Sub-consumator", value: "Valoare", inverter: "Invertor", charger: "Stație",
    e_general: "General", e_home: "Casă (hub)", e_solar: "Invertoare solare", e_grid: "Rețea", e_batteries: "Baterii", e_evs: "Stații auto (EV)",
    e_consumers: "Consumatori (arbore)", e_forecast: "Prognoză solară",
    e_hintCompact: "Mod compact: o singură coloană, fără linii animate, cu săgeți care arată sensul fluxului.",
    e_hintHome: "Opțional: fără entitate, consumul casei se calculează din surse minus ieșiri.",
    e_stringsH: "String-uri PV ale acestui invertor", e_hintStrings: "Dacă invertorul nu are entitate proprie, puterea lui = suma string-urilor.",
    e_addString: "+ String PV", e_addInverter: "+ Invertor", e_addGrid: "+ Adaugă rețea", e_removeGrid: "✕ Elimină rețeaua",
    e_addBattery: "+ Baterie", e_addCharger: "+ Stație", e_addConsumer: "+ Consumator", e_addSub: "+ Sub-consumator",
    e_subH: "Sub-consumatori", e_hintSub: "Fără entitate proprie, consumul = suma sub-consumatorilor.",
    e_enableFc: "+ Activează prognoza", e_disableFc: "✕ Dezactivează prognoza", e_valuesH: "Valori afișate", e_addValue: "+ Valoare",
    e_hourlyH: "Grafic orar (opțional)",
    importedToday: "Importat", exportedToday: "Exportat",
    e_themeWeather: "Cer meteo (fundal live, în culori)", e_themeDark: "Întunecată", e_themeLight: "Luminoasă", e_themeHa: "Tema Home Assistant", e_themeNeon: "Neon",
    e_appearance: "Aspect", e_skyFull: "Cer complet zi / noapte (aspectul inițial)", e_skyTint: "Tentă discretă peste fundalul temei", e_skyOff: "Fără (fundalul simplu al temei)",
    e_hintTheme: "Tema stilizează cardurile; cerul din spate urmează vremea, ziua și noaptea (soare, lună, stele, nori, ploaie, ninsoare).",
    e_colors: "Culori de accent", e_hintColors: "Orice culoare CSS, ex. #ffc83d. Gol = culoarea temei.",
    e_hintHourly: "Forecast.Solar nu expune valorile orare ca senzor: bifează „Folosește prognoza din Energy dashboard”. Alternativ: entitate + atribut cu valori pe ore.",
    e_actions: "Acțiuni la atingere / apăsare lungă",
    e_modeAuto: "Automat (compact pe telefon)", e_modeFull: "Mereu complet", e_modeCompact: "Mereu compact", e_langAuto: "Automat (limba Home Assistant)",
  },
};
const tr = (tag, k, v) => {
  const base = String(tag || "en").toLowerCase().split("-")[0];
  const d = I18N[base] || I18N.en;
  let out = d[k] ?? I18N.en[k] ?? k;
  if (v) Object.keys(v).forEach((x) => { out = out.replace("{" + x + "}", v[x]); });
  return out;
};
const langOf = (config, hass) => {
  const c = config && config.language;
  if (c && c !== "auto") return c;
  return (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
};

const SCENES = {
  sunny: { sky: "clear", clouds: 0, sun: 1 },
  "clear-night": { sky: "clear", clouds: 0, sun: 1 },
  partlycloudy: { sky: "partly", clouds: 2, sun: 0.85 },
  windy: { sky: "partly", clouds: 3, sun: 0.7 },
  "windy-variant": { sky: "cloudy", clouds: 4, sun: 0.3 },
  cloudy: { sky: "cloudy", clouds: 5, sun: 0.15 },
  exceptional: { sky: "cloudy", clouds: 5, sun: 0.1 },
  rainy: { sky: "rain", clouds: 6, rain: 140, sun: 0 },
  pouring: { sky: "pour", clouds: 6, rain: 300, sun: 0 },
  lightning: { sky: "storm", clouds: 6, flash: true, sun: 0 },
  "lightning-rainy": { sky: "storm", clouds: 6, rain: 240, flash: true, sun: 0 },
  snowy: { sky: "snow", clouds: 5, snow: 110, sun: 0 },
  "snowy-rainy": { sky: "snow", clouds: 6, snow: 70, rain: 70, sun: 0 },
  hail: { sky: "storm", clouds: 6, hail: 120, sun: 0 },
  fog: { sky: "fog", clouds: 2, fog: true, sun: 0.05 },
};

const SKY = {
  clear: [["#1d6fd1", "#79c3f4"], ["#050919", "#1a2a5e"]],
  partly: [["#3d7cb6", "#a2c5dd"], ["#0a1027", "#2a3759"]],
  cloudy: [["#55677b", "#8d9ba9"], ["#151a26", "#313a4b"]],
  rain: [["#33475c", "#5c7288"], ["#0b1019", "#212b3a"]],
  pour: [["#25323f", "#455769"], ["#070a10", "#18212c"]],
  snow: [["#7d95ab", "#cddae7"], ["#19243a", "#46597a"]],
  fog: [["#7d8992", "#b4bbc1"], ["#1b2127", "#3d454d"]],
  storm: [["#222633", "#424860"], ["#06070c", "#1a1e2c"]],
};

const CLOUD_COLOR = {
  day: "rgba(255,255,255,.65)",
  dull: "rgba(214,221,228,.5)",
  dark: "rgba(58,70,84,.7)",
  night: "rgba(96,108,134,.4)",
  nightDark: "rgba(40,48,64,.6)",
};

if (typeof document !== "undefined" && !document.getElementById("jello-flux-props")) {
  const st = document.createElement("style");
  st.id = "jello-flux-props";
  st.textContent = '@property --jfa { syntax: "<angle>"; inherits: false; initial-value: 0deg; }';
  document.head.append(st);
}

/* efecte meteo: se aplica peste orice tema (weather = cer complet; dark/light = doar efecte + tenta usoara) */
const FX = {
  weather: { skyOp: 1, cloud: CLOUD_COLOR, rain: "rgba(200,220,255,.45)", snow: "rgba(255,255,255,.85)", hail: "rgba(235,245,255,.8)", stars: 1,
    sunC1: "#fffbe0", sunC2: "rgba(255,226,122,.75)", moonC1: "#fffef5", moonC2: "#d8dcec", moonGlow: "rgba(190,205,255,.35)" },
  dark: { skyOp: 0.3,
    cloud: { day: "rgba(190,205,225,.13)", dull: "rgba(190,205,225,.12)", dark: "rgba(120,135,160,.17)", night: "rgba(120,140,190,.14)", nightDark: "rgba(90,100,140,.18)" },
    rain: "rgba(170,200,255,.5)", snow: "rgba(255,255,255,.85)", hail: "rgba(235,245,255,.8)", stars: 1,
    sunC1: "#fffbe0", sunC2: "rgba(255,214,90,.7)", moonC1: "#fffef5", moonC2: "#d8dcec", moonGlow: "rgba(190,205,255,.30)" },
  light: { skyOp: 0.26,
    cloud: { day: "rgba(110,130,165,.20)", dull: "rgba(100,115,140,.24)", dark: "rgba(70,85,110,.30)", night: "rgba(60,75,105,.22)", nightDark: "rgba(40,55,85,.28)" },
    rain: "rgba(50,100,180,.55)", snow: "rgba(110,145,195,.6)", hail: "rgba(80,115,170,.85)", stars: 0,
    sunC1: "#ffe27a", sunC2: "rgba(255,190,30,.8)", moonC1: "#eef1f9", moonC2: "#8f9dc0", moonGlow: "rgba(90,110,165,.40)" },
};

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmtP = (w) => {
  const a = Math.abs(w);
  if (a >= 1000) return (w / 1000).toLocaleString(NUM_LOCALE, { maximumFractionDigits: a >= 10000 ? 1 : 2 }) + " kW";
  return Math.round(w).toLocaleString(NUM_LOCALE) + " W";
};
const fmtDur = (h) => {
  if (!isFinite(h) || h <= 0) return "";
  const m = Math.round(h * 60);
  return m >= 60 ? `~${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m` : `~${m}m`;
};

const STYLE = `
ha-card {
  --jf-fg: #fff; --jf-bg: transparent;
  --jf-node-bg: rgba(255,255,255,.10); --jf-node-bg-active: rgba(255,255,255,.14); --jf-child-bg: rgba(255,255,255,.07);
  --jf-border: rgba(255,255,255,.17); --jf-soft: rgba(255,255,255,.22); --jf-track: rgba(255,255,255,.12); --jf-line: rgba(255,255,255,.16);
  --jf-blur: blur(14px) saturate(1.2); --jf-tshadow: 0 1px 8px rgba(0,0,0,.3); --jf-node-shadow: none; --jf-fc-bg: rgba(255,255,255,.10);
}
ha-card.theme-dark {
  --jf-fg: #e8eaed; --jf-bg: #14161b; --jf-node-bg: #1d2027; --jf-node-bg-active: #232832; --jf-child-bg: #252a33;
  --jf-border: rgba(255,255,255,.07); --jf-soft: rgba(255,255,255,.16); --jf-track: rgba(255,255,255,.09); --jf-line: rgba(255,255,255,.10);
  --jf-blur: none; --jf-tshadow: none; --jf-fc-bg: #1d2027;
}
ha-card.theme-light {
  --jf-fg: #1b2430; --jf-bg: #f2f5f9; --jf-node-bg: #ffffff; --jf-node-bg-active: #ffffff; --jf-child-bg: #f5f7fb;
  --jf-border: rgba(24,36,56,.08); --jf-soft: rgba(24,36,56,.18); --jf-track: rgba(24,36,56,.10); --jf-line: rgba(24,36,56,.14);
  --jf-blur: none; --jf-tshadow: none; --jf-fc-bg: #ffffff;
  --jf-node-shadow: 0 1px 2px rgba(24,36,56,.06), 0 6px 16px -8px rgba(24,36,56,.16);
}
ha-card.theme-ha {
  --jf-fg: var(--primary-text-color, #e1e1e1); --jf-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c));
  --jf-node-bg: color-mix(in srgb, var(--secondary-background-color, var(--card-background-color, #282828)) 90%, transparent);
  --jf-node-bg-active: var(--secondary-background-color, var(--card-background-color, #282828));
  --jf-child-bg: color-mix(in srgb, var(--card-background-color, #1c1c1c) 78%, transparent);
  --jf-border: var(--divider-color, rgba(127,127,127,.25)); --jf-soft: var(--divider-color, rgba(127,127,127,.35));
  --jf-track: color-mix(in srgb, var(--primary-text-color, #fff) 14%, transparent);
  --jf-line: color-mix(in srgb, var(--primary-text-color, #fff) 18%, transparent);
  --jf-blur: none; --jf-tshadow: none;
  --jf-fc-bg: color-mix(in srgb, var(--secondary-background-color, var(--card-background-color, #282828)) 90%, transparent);
}
ha-card.theme-neon {
  --jf-fg: #f3f1ff; --jf-bg: radial-gradient(120% 80% at 10% 0%, #1a1038 0%, #090812 55%, #05040a 100%);
  --jf-node-bg: rgba(18,14,36,.78); --jf-node-bg-active: rgba(28,22,56,.88); --jf-child-bg: rgba(32,26,64,.6);
  --jf-border: rgba(160,140,255,.22); --jf-soft: rgba(190,170,255,.28); --jf-track: rgba(255,255,255,.10); --jf-line: rgba(160,140,255,.24);
  --jf-blur: blur(6px); --jf-tshadow: 0 0 12px rgba(120,100,255,.55); --jf-fc-bg: rgba(18,14,36,.78);
}
.theme-neon .node { border-color: color-mix(in srgb, var(--c) 42%, transparent); }
.theme-neon .node.active { box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 70%, transparent), 0 0 22px -2px color-mix(in srgb, var(--c) 55%, transparent); }
.theme-neon .val { text-shadow: 0 0 10px color-mix(in srgb, var(--c) 55%, transparent); }
.sky-off .bg { display: none; }
.sky-tint .scrim { display: none; }
ha-card.sky-full { --jf-line: rgba(255,255,255,.18); }
.sky-full .title, .sky-full .wx { color: #fff; text-shadow: 0 1px 8px rgba(0,0,0,.35); }
.sub.multi { white-space: pre-line; overflow: visible; text-overflow: clip; }
:host { display: block; }
ha-card {
  position: relative; overflow: hidden; color: var(--jf-fg); background: var(--jf-bg);
  border-radius: 22px; border: none; isolation: isolate;
  font-family: var(--paper-font-body1_-_font-family, "Roboto", system-ui, sans-serif);
}
.bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.bg > div, .bg > canvas { position: absolute; inset: 0; }
.sky { background: linear-gradient(180deg, var(--g1, #1d6fd1), var(--g2, #79c3f4)); opacity: var(--sky-op, 1); transition: opacity 1s; }
.scrim { background: linear-gradient(180deg, rgba(0,0,0,.18), rgba(0,0,0,.34)); }
.stars { opacity: var(--stars, 0); transition: opacity 2s; }
.stars i { position: absolute; width: 2px; height: 2px; border-radius: 50%; background: #fff; animation: tw 3s ease-in-out infinite; }
@keyframes tw { 50% { opacity: .25; } }
.bg .sun, .bg .moon { right: auto; bottom: auto; border-radius: 50%; transition: left 2s, top 2s, opacity 2s; }
.sun {
  width: 90px; height: 90px; margin: -45px 0 0 -45px;
  background: radial-gradient(circle, var(--sun-c1, #fffbe0) 0 22%, var(--sun-c2, rgba(255,226,122,.75)) 38%, rgba(255,190,60,0) 70%);
  opacity: var(--sun, 0);
}
.bg .moon {
  width: 46px; height: 46px; left: 80%; top: 18%; margin: -23px 0 0 -23px;
  background: radial-gradient(circle at 35% 35%, var(--moon-c1, #fffef5), var(--moon-c2, #d8dcec) 70%);
  box-shadow: 0 0 28px 6px var(--moon-glow, rgba(190,205,255,.35));
  opacity: var(--moon, 0);
}
.clouds .c {
  position: absolute; inset: auto; border-radius: 50%; background: var(--cloud, #fff);
  filter: blur(26px); opacity: 0; transition: opacity 2s; animation: drift linear infinite;
}
.clouds .c.on { opacity: 1; }
@keyframes drift { from { transform: translateX(-60%); } to { transform: translateX(calc(100vw)); } }
.fog { opacity: 0; transition: opacity 2s; background: linear-gradient(0deg, rgba(220,226,232,.55), rgba(220,226,232,.05) 70%); }
.fog.on { opacity: 1; animation: fogmove 14s ease-in-out infinite alternate; }
@keyframes fogmove { to { transform: translateX(6%); } }
.flash { background: #dfe8ff; opacity: 0; }
.flash.go { animation: fl .9s linear; }
@keyframes fl { 0%,100% { opacity: 0; } 8% { opacity: .65; } 18% { opacity: .08; } 28% { opacity: .5; } 45% { opacity: 0; } }

.content { position: relative; z-index: 1; padding: 16px 16px 14px; }
.header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 14px; }
.title { font-size: 1.25rem; font-weight: 500; letter-spacing: .1px; text-shadow: var(--jf-tshadow); }
.wx { font-size: .9rem; opacity: .92; display: flex; gap: 8px; align-items: center; text-shadow: var(--jf-tshadow); }
.wx b { font-weight: 500; font-size: 1.05rem; }

.stage {
  position: relative; display: grid; gap: 22px 40px;
  grid-template-columns: minmax(0,1fr) auto minmax(0,1fr);
  grid-template-areas: "top top top" "left mid right" "bottom bottom bottom";
  align-items: center;
}
.stage.no-top { grid-template-areas: "left mid right" "bottom bottom bottom"; }
.stage.no-bottom { grid-template-areas: "top top top" "left mid right"; }
.stage.no-top.no-bottom { grid-template-areas: "left mid right"; }
.col { display: flex; flex-direction: column; gap: 10px; min-width: 0; z-index: 1; }
.top { grid-area: top; flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: flex-start; }
.top > .node { flex: 1 1 300px; max-width: 560px; }
.left { grid-area: left; align-self: center; align-items: flex-end; } .left > .node { width: 100%; max-width: 360px; } .mid { grid-area: mid; align-items: center; } .right { grid-area: right; align-self: center; align-items: flex-start; } .right > .node { width: 100%; max-width: 440px; }
.right > .node.ev { order: 9000; } .right > .node.other { order: 9999; }
.bottom { grid-area: bottom; flex-direction: row; flex-wrap: wrap; justify-content: center; z-index: 1; }
.bottom > .node { flex: 1 1 170px; max-width: 300px; }
svg.links { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 0; }
.base { fill: none; stroke: var(--jf-line); stroke-width: 1.5; }
.flow { fill: none; stroke-linecap: round; stroke-dasharray: 1 15; opacity: 0; transition: opacity .6s; animation: dash 1.2s linear infinite; filter: drop-shadow(0 0 3px currentColor); }
.flow.on { opacity: 1; }
@keyframes dash { to { stroke-dashoffset: -16; } }

.node {
  --c: #fff; position: relative; min-width: 0;
  background: var(--jf-node-bg); backdrop-filter: var(--jf-blur); -webkit-backdrop-filter: var(--jf-blur);
  border: 1px solid var(--jf-border); border-radius: 16px; box-shadow: var(--jf-node-shadow);
  transition: box-shadow .5s, background .5s, opacity .5s, transform .25s cubic-bezier(.2,.8,.2,1);
}
.node.hidden { display: none !important; }
.node.active { box-shadow: 0 0 0 1px color-mix(in srgb, var(--c) 55%, transparent), 0 6px 22px -6px color-mix(in srgb, var(--c) 60%, transparent); background: var(--jf-node-bg-active); }
.node:not(.active) { opacity: .82; }
.node.warn { box-shadow: 0 0 0 1.5px #ff5c5c, 0 6px 22px -4px rgba(255,70,70,.7); animation: warnp 1.6s ease-in-out infinite; }
.node.warn > .head .ic, .node.low > .head .ic { background: rgba(255,90,90,.3); color: #ff7a7a; }
@keyframes warnp { 50% { box-shadow: 0 0 0 1.5px #ff5c5c, 0 6px 30px -2px rgba(255,70,70,.95); } }
.head { display: flex; align-items: center; gap: 9px; padding: 8px 10px; cursor: pointer; position: relative; border-radius: 16px; transition: transform .12s; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.head:focus-visible { outline: 2px solid var(--jf-fg); outline-offset: 2px; }
.ic { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 28%, transparent); color: var(--c); }
.ic ha-icon { --mdc-icon-size: 20px; }
.txt { min-width: 0; flex: 1; line-height: 1.2; }
.name { font-size: .78rem; opacity: .85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.val { font-size: 1.02rem; font-weight: 500; font-variant-numeric: tabular-nums; }
.sub { font-size: .72rem; opacity: .8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sub:empty { display: none; }
.chev { --mdc-icon-size: 20px; flex: none; opacity: .75; transition: transform .25s; padding: 4px; margin: -4px; }
.node.collapsed > .head .chev { transform: rotate(-90deg); }
.dir { display: none; --mdc-icon-size: 20px; flex: none; opacity: .3; }
.dir.on { opacity: 1; color: var(--c); animation: nudge 1.1s ease-in-out infinite; }
.dir.up { transform: rotate(180deg); }
.dir.up.on { animation-name: nudgeup; }
@keyframes nudge { 50% { translate: 0 3px; } }
@keyframes nudgeup { 50% { translate: 0 -3px; } }
.bar { position: absolute; left: 10px; right: 10px; bottom: 3px; height: 2px; border-radius: 2px; background: var(--jf-track); }
.bar i { display: block; height: 100%; width: var(--pct, 0%); background: var(--c); border-radius: 2px; transition: width .6s; }
.children { margin: 0 8px 8px 22px; padding-left: 10px; border-left: 1.5px solid var(--jf-soft); display: flex; flex-direction: column; gap: 6px; }
.children .node { border-radius: 12px; background: var(--jf-child-bg); }
.children .head { padding: 5px 8px; gap: 7px; border-radius: 12px; }
.children .ic { width: 26px; height: 26px; } .children .ic ha-icon { --mdc-icon-size: 16px; }
.children .val { font-size: .9rem; }
.children .children { margin-left: 14px; }
.children .node::before { content: ""; position: absolute; left: -11.5px; top: 18px; width: 10px; border-top: 1.5px solid var(--jf-soft); }

.hub { min-width: 150px; flex-direction: column; text-align: center; border-radius: 26px; padding: 12px 14px; }
.hub .head { flex-direction: column; padding: 0; gap: 4px; }
.hub .ic { width: 42px; height: 42px; } .hub .ic ha-icon { --mdc-icon-size: 26px; }
.hub .val { font-size: 1.6rem; font-weight: 500; }
.hub .name, .hub .sub { text-align: center; }

.narrow .head { padding: 6px 7px; gap: 6px; }
.narrow .ic { width: 28px; height: 28px; } .narrow .ic ha-icon { --mdc-icon-size: 17px; }
.narrow .val { font-size: .92rem; } .narrow .name { font-size: .7rem; } .narrow .sub { font-size: .66rem; }
.narrow .hub { min-width: 92px; padding: 10px; } .narrow .hub .val { font-size: 1.1rem; }
.narrow .stage { gap: 14px 6px; }

/* mod compact: o singura coloana, fara linii; sageata animata arata sensul fluxului */
.compact .content { padding: 12px 12px 10px; }
.compact .stage { display: flex; flex-direction: column; gap: 8px; }
.compact .top { order: 1; flex-direction: column; flex-wrap: nowrap; } .compact .top > .node { flex: none; max-width: none; }
.compact .left, .compact .right { align-items: stretch; } .compact .left > .node, .compact .right > .node { max-width: none; }
.compact .left { order: 2; } .compact .mid { order: 3; } .compact .bottom { order: 4; } .compact .right { order: 5; }
.compact svg.links { display: none; }
.compact .col { gap: 6px; }
.compact .col:empty { display: none; }
.compact .col.mid { align-items: stretch; }
.compact .bottom { flex-direction: column; flex-wrap: nowrap; justify-content: flex-start; }
.compact .bottom > .node { flex: none; max-width: none; }
.compact .dir { display: block; }
.compact .txt { display: grid; grid-template-columns: minmax(0,1fr) auto; column-gap: 8px; align-items: center; }
.compact .txt .name, .compact .txt .sub { grid-column: 1; }
.compact .txt .val { grid-column: 2; grid-row: 1 / span 2; font-size: 1rem; }
.compact .head { padding: 7px 10px; }
.compact .hub { min-width: 0; border-radius: 18px; padding: 8px 10px; }
.compact .hub .head { flex-direction: row; gap: 9px; padding: 0; }
.compact .hub .name, .compact .hub .sub { text-align: left; }
.compact .hub .ic { width: 38px; height: 38px; }
.compact .hub .val { font-size: 1.3rem; }
.compact .children .txt .val { font-size: .9rem; }
.compact .header { margin-bottom: 10px; }

.fc { margin-top: 14px; padding: 10px 12px 8px; border-radius: 16px; background: var(--jf-fc-bg); backdrop-filter: var(--jf-blur); -webkit-backdrop-filter: var(--jf-blur); border: 1px solid var(--jf-border); }
.fc:empty { display: none; }
.fc h4 { margin: 0 0 8px; font-size: .85rem; font-weight: 500; opacity: .9; }
.chips { display: flex; flex-wrap: wrap; gap: 6px 18px; }
.chip { line-height: 1.15; } .chip span { display: block; font-size: .72rem; opacity: .75; } .chip b { font-weight: 500; font-size: .98rem; color: var(--c-solar, #ffc83d); }
.hourly { position: relative; margin-top: 10px; height: 58px; }
.hbars { display: flex; align-items: flex-end; gap: 2px; height: 100%; }
.hbars i { flex: 1; min-height: 2px; background: var(--c-solar, #ffc83d); border-radius: 3px 3px 0 0; }
.hnow { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed var(--jf-fg); }
.hmax { position: absolute; top: -4px; right: 0; font-size: .68rem; opacity: .75; }
.hlbl { display: flex; justify-content: space-between; font-size: .68rem; opacity: .75; margin-top: 3px; }

/* ===== animatii ===== */
.col > .node:hover { transform: translateY(-2px); }
.head:active { transform: scale(.985); }
.ic { position: relative; }
.ic::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--c); opacity: 0; pointer-events: none; }
.node.active > .head .ic::after { animation: ripple var(--rp, 2.4s) ease-out infinite; }
@keyframes ripple { 0% { transform: scale(1); opacity: .6; } 100% { transform: scale(1.75); opacity: 0; } }
.node.solar.active > .head .ic ha-icon { animation: glow 3s ease-in-out infinite; }
@keyframes glow { 50% { filter: drop-shadow(0 0 5px var(--c)); transform: scale(1.1); } }
.node.chg > .head .ic ha-icon { animation: chg 1.4s ease-in-out infinite; }
@keyframes chg { 0%, 100% { opacity: 1; transform: translateY(0); } 50% { opacity: .45; transform: translateY(-2px); } }
.node.dis > .head .ic ha-icon { animation: dis 2.6s ease-in-out infinite; }
@keyframes dis { 50% { opacity: .5; } }
.node.low > .head .ic { animation: lowb 1.1s ease-in-out infinite; }
@keyframes lowb { 50% { background: rgba(255,90,90,.6); } }
.hub::before {
  content: ""; position: absolute; inset: -1.5px; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: conic-gradient(from var(--jfa), transparent 0 50%, var(--c) 85%, transparent 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  opacity: 0; transition: opacity .6s;
}
.hub.active::before { opacity: 1; animation: jfa var(--hs, 6s) linear infinite; }
@keyframes jfa { to { --jfa: 360deg; } }
.cwrap { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .32s cubic-bezier(.2,.8,.2,1), opacity .25s; }
.node.collapsed > .cwrap { grid-template-rows: 0fr; opacity: 0; }
.cin { overflow: hidden; min-height: 0; padding: 6px; margin: -6px; }
.enter .header, .enter .fc { animation: nodein .6s cubic-bezier(.2,.8,.2,1) backwards; }
.enter .node { animation: nodein .6s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--i, 0) * 70ms); }
.enter svg.links { animation: fadein 1s .5s backwards; }
@keyframes nodein { from { opacity: 0; transform: translateY(14px) scale(.96); } }
@keyframes fadein { from { opacity: 0; } }
.hbars i { transform-origin: bottom; }
.hbars.first i { animation: grow .7s cubic-bezier(.2,.8,.2,1) backwards; animation-delay: calc(var(--k, 0) * 30ms); }
@keyframes grow { from { transform: scaleY(0); } }
.noanim *, .noanim *::before, .noanim *::after { animation: none !important; transition: none !important; }

@media (prefers-reduced-motion: reduce) {
  .flow, .clouds .c, .stars i, .fog.on, .dir.on, .node.warn, .ic::after, .hub::before, .node ha-icon, .enter .node, .hbars.first i { animation: none !important; }
}
`;

class FluxEnergyCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._collapsed = new Set();
    this._seen = new Set();
    this._nodes = new Map();
    this._cfgById = new Map();
    this._links = new Map();
    this._parts = [];
    this._fx = FX.weather;
    this._mode = null;
    this._built = false;
  }

  static getConfigElement() {
    return document.createElement("jello-flux-energy-card-editor");
  }

  static getStubConfig() {
    return {
      title: "Energie",
      weather_entity: "weather.home",
      solar: [{ name: "Invertor", entity: "sensor.solar_power", strings: [{ name: "String 1", entity: "sensor.pv1_power" }] }],
      grid: { entity: "sensor.grid_power" },
      consumers: [{ name: "Casa", entity: "sensor.house_power" }],
    };
  }

  getCardSize() { return 8; }

  setConfig(config) {
    if (!config) throw new Error("Configuratie lipsa");
    const arr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
    this._config = {
      sun_entity: "sun.sun",
      show_other: true,
      mode: "auto",
      ...config,
      solar: arr(config.solar),
      batteries: arr(config.batteries),
      evs: arr(config.evs || config.ev),
      consumers: arr(config.consumers),
    };
    this._anim = this._config.animations !== false;
    if (this._hass) NUM_LOCALE = this._langTag();
    this._built = false;
    this._collapsed = new Set();
    this._seen = new Set();
    if (this._hass) { this._build(); this._update(); }
  }

  set hass(h) {
    this._hass = h;
    NUM_LOCALE = this._langTag();
    if (!this._config) return;
    if (!this._built) this._build();
    this._update();
  }

  connectedCallback() {
    if (this._ro && this._built) this._ro.observe(this);
    if (this._mode && !this._raf && this._parts.length) this._raf = requestAnimationFrame(this._loop);
  }

  disconnectedCallback() {
    if (this._ro) this._ro.disconnect();
    cancelAnimationFrame(this._raf); this._raf = null;
    cancelAnimationFrame(this._twRaf); this._twRaf = null;
    clearTimeout(this._flashT);
  }

  /* ---------- helperi ---------- */
  _p(entityId) {
    if (!entityId) return null;
    const s = this._hass.states[entityId];
    if (!s) return null;
    const v = parseFloat(s.state);
    if (isNaN(v)) return null;
    const u = String(s.attributes.unit_of_measurement || "W").toLowerCase();
    return u === "kw" ? v * 1000 : u === "mw" ? v * 1e6 : v;
  }

  _fmtState(entityId) {
    const s = this._hass.states[entityId];
    if (!s || ["unknown", "unavailable"].includes(s.state)) return "–";
    if (s.attributes.device_class === "timestamp") {
      const d = new Date(s.state);
      return isNaN(d) ? s.state : d.toLocaleTimeString(NUM_LOCALE, { hour: "2-digit", minute: "2-digit" });
    }
    const n = parseFloat(s.state);
    const u = s.attributes.unit_of_measurement || "";
    return isNaN(n) ? s.state : n.toLocaleString(NUM_LOCALE, { maximumFractionDigits: 2 }) + (u ? " " + u : "");
  }

  _langTag() { return langOf(this._config, this._hass); }
  _t(k, v) { return tr(this._langTag(), k, v); }
  _theme() { const t = this._config && this._config.theme; return t && PALETTES[t] ? t : "weather"; }
  _pal() { return { ...PALETTES[this._theme()], ...((this._config && this._config.colors) || {}) }; }

  _extras(cfg) {
    const o = [];
    if (cfg.energy_entity) o.push(this._t("today") + " " + this._fmtState(cfg.energy_entity));
    if (cfg.forecast_entity) o.push(this._t("fcst") + " " + this._fmtState(cfg.forecast_entity));
    return o;
  }

  /* ---------- actiuni (tap / hold) ---------- */
  _runAction(cfg, kind) {
    const h = this._hass;
    const a = cfg[kind + "_action"];
    const entity = cfg.entity || cfg.power_entity || cfg.import_entity;
    const conf = a && a.action && a.action !== "default" ? a : kind === "tap" ? { action: "more-info" } : { action: "none" };
    const ent = conf.entity || entity;
    switch (conf.action) {
      case "more-info":
        if (ent) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: ent }, bubbles: true, composed: true }));
        break;
      case "toggle":
        if (ent) h.callService("homeassistant", "toggle", { entity_id: ent });
        break;
      case "navigate":
        if (conf.navigation_path) {
          history[conf.navigation_replace ? "replaceState" : "pushState"](null, "", conf.navigation_path);
          window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !!conf.navigation_replace } }));
        }
        break;
      case "url":
        if (conf.url_path) window.open(conf.url_path, "_blank", "noopener");
        break;
      case "perform-action":
      case "call-service": {
        const svc = conf.perform_action || conf.service;
        if (!svc || !svc.includes(".")) break;
        const [d, s] = svc.split(".");
        h.callService(d, s, { ...(conf.data || conf.service_data || {}) }, conf.target);
        break;
      }
      default: break;
    }
  }

  /* ---------- constructie DOM ---------- */
  _nodeHTML(id, type, cfg, side, opts = {}) {
    this._cfgById.set(id, cfg);
    const icon = cfg.icon || ICONS[type];
    const color = cfg.color || this._pal()[type];
    const hasKids = !!(opts.children && opts.children.length);
    if (hasKids && cfg.collapsed && !this._seen.has(id)) { this._seen.add(id); this._collapsed.add(id); }
    const collapsed = hasKids && this._collapsed.has(id);
    return `
      <div class="node ${type}${hasKids ? " parent" : ""}${collapsed ? " collapsed" : ""}" data-id="${id}" data-side="${side}" style="--c:${esc(color)}">
        <div class="head" tabindex="0" role="button">
          <div class="ic"><ha-icon icon="${esc(icon)}"></ha-icon></div>
          <div class="txt"><div class="name">${esc(cfg.name || "")}</div><div class="val">–</div><div class="sub"></div></div>
          ${type !== "home" ? `<ha-icon class="dir" icon="mdi:arrow-down-bold"></ha-icon>` : ""}
          ${hasKids ? `<ha-icon class="chev" icon="mdi:chevron-down"></ha-icon>` : ""}
          ${opts.bar ? `<div class="bar"><i></i></div>` : ""}
        </div>
        ${hasKids ? `<div class="cwrap"><div class="cin"><div class="children">${opts.children}</div></div></div>` : ""}
      </div>`;
  }

  _consumerHTML(cfg, id, depth) {
    const kids = (cfg.children || []).map((k, i) => this._consumerHTML(k, `${id}_${i}`, depth + 1)).join("");
    return this._nodeHTML(id, "load", cfg, depth ? "child" : "right", { children: kids, bar: true });
  }

  _solarHTML(s, i) {
    const id = "solar" + i;
    const kids = (s.strings || []).map((st, j) =>
      this._nodeHTML(`${id}_${j}`, "solar", { icon: "mdi:solar-panel", name: `${this._t("string")} ${j + 1}`, ...st }, "child", { bar: true })).join("");
    return this._nodeHTML(id, "solar", { name: this._t("solar"), ...s }, "top", { children: kids });
  }

  _build() {
    const c = this._config;
    this._nodes.clear(); this._cfgById.clear(); this._links.clear();
    let top = "", left = "", right = "", bottom = "";
    c.solar.forEach((s, i) => (top += this._solarHTML(s, i)));
    if (c.grid) left += this._nodeHTML("grid", "grid", { name: this._t("grid"), ...c.grid }, "left");
    c.batteries.forEach((b, i) => (bottom += this._nodeHTML("bat" + i, "battery", { name: this._t("battery"), ...b }, "bottom")));
    right = c.consumers.map((x, i) => this._consumerHTML(x, "c" + i, 0)).join("");
    c.evs.forEach((e, i) => (right += this._nodeHTML("ev" + i, "ev", { name: this._t("ev"), ...e }, "right")));
    if (c.show_other) right += this._nodeHTML("other", "other", { name: c.other_name || this._t("other") }, "right", { bar: true });
    const hub = this._nodeHTML("hub", "home", { name: this._t("home"), ...(c.home || {}) }, "mid");

    const theme = this._theme(), pal = this._pal();
    const stars = Array.from({ length: 60 }, () =>
      `<i style="left:${Math.random() * 100}%;top:${Math.random() * 70}%;animation-delay:${(Math.random() * 3).toFixed(1)}s"></i>`).join("");
    const clouds = Array.from({ length: 7 }, (_, i) =>
      `<div class="c" style="top:${(2 + i * 11) % 60}%;width:${160 + (i * 53) % 140}px;height:${60 + (i * 29) % 50}px;animation-duration:${70 + (i * 17) % 60}s;animation-delay:-${(i * 19) % 70}s"></div>`).join("");

    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
      <ha-card class="theme-${theme} sky-${this._skyMode()}" style="--c-solar:${esc(pal.solar)}">
        <div class="bg">
          <div class="sky"></div><div class="stars">${stars}</div><div class="sun"></div><div class="moon"></div>
          <div class="clouds">${clouds}</div><div class="fog"></div><canvas></canvas><div class="flash"></div><div class="scrim"></div>
        </div>
        <div class="content">
          <div class="header"><div class="title">${esc(c.title || "")}</div><div class="wx"></div></div>
          <div class="stage${top ? "" : " no-top"}${bottom ? "" : " no-bottom"}">
            <svg class="links"></svg>
            <div class="col top">${top}</div>
            <div class="col left">${left}</div>
            <div class="col mid">${hub}</div>
            <div class="col right">${right}</div>
            <div class="col bottom">${bottom}</div>
          </div>
          <div class="fc"></div>
        </div>
      </ha-card>`;

    const root = this.shadowRoot;
    this._stage = root.querySelector(".stage");
    this._svg = root.querySelector("svg.links");
    this._bg = root.querySelector(".bg");
    this._canvas = root.querySelector("canvas");
    this._ctx = this._canvas.getContext("2d");
    root.querySelectorAll(".node").forEach((el) => this._nodes.set(el.dataset.id, el));
    let idx = 0;
    this._nodes.forEach((el) => el.style.setProperty("--i", Math.min(idx++, 14)));
    const cardEl = root.querySelector("ha-card");
    cardEl.classList.toggle("noanim", !this._anim);
    if (!this._entered && this._anim) {
      cardEl.classList.add("enter");
      setTimeout(() => cardEl.classList.remove("enter"), 1900);
    }
    this._entered = true;

    this._nodes.forEach((el, id) => {
      const head = el.querySelector(":scope > .head");
      const cfg = this._cfgById.get(id) || {};
      let timer = null, held = false;
      const clear = () => { clearTimeout(timer); timer = null; };
      head.addEventListener("pointerdown", (e) => {
        if (e.target.closest && e.target.closest(".chev")) return;
        held = false; clear();
        if (cfg.hold_action && cfg.hold_action.action && !["none", "default"].includes(cfg.hold_action.action)) {
          timer = setTimeout(() => { held = true; this._runAction(cfg, "hold"); }, 500);
        }
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((t) => head.addEventListener(t, clear));
      head.addEventListener("click", (ev) => {
        if (held) { held = false; return; }
        if (ev.target.closest && ev.target.closest(".chev")) {
          ev.stopPropagation();
          el.classList.toggle("collapsed");
          el.classList.contains("collapsed") ? this._collapsed.add(id) : this._collapsed.delete(id);
          this._animateLinks();
          return;
        }
        this._runAction(cfg, "tap");
      });
      head.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._runAction(cfg, "tap"); } });
    });

    if (this._ro) this._ro.disconnect();
    this._ro = new ResizeObserver(() => {
      const w = this.clientWidth;
      const mode = this._config.mode || "auto";
      this._compact = mode === "compact" || (mode !== "full" && w > 0 && w < 460);
      const card = this.shadowRoot.querySelector("ha-card");
      card.classList.toggle("compact", this._compact);
      card.classList.toggle("narrow", !this._compact && w > 0 && w < 600);
      this._sizeCanvas();
      this._applyLinks();
    });
    this._ro.observe(this);
    this._built = true;
    this._mode = null;
  }

  /* ---------- actualizare date ---------- */
  _setNode(id, { val, sub, active, pct, w }) {
    const el = this._nodes.get(id);
    if (!el) return null;
    const valEl = el.querySelector(".val");
    if (w != null) {
      this._tween(valEl, w);
      el.style.setProperty("--rp", clamp(3.2 - Math.log10(w + 1) * 0.6, 1.1, 3.2).toFixed(2) + "s");
      if (id === "hub") el.style.setProperty("--hs", clamp(8 - Math.log10(w + 1) * 1.4, 2.5, 8).toFixed(1) + "s");
    } else valEl.textContent = val;
    const subEl = el.querySelector(".sub");
    subEl.textContent = sub || "";
    subEl.classList.toggle("multi", !!sub && sub.includes("\n"));
    el.classList.toggle("active", !!active);
    if (pct != null) el.style.setProperty("--pct", clamp(pct, 0, 100).toFixed(0) + "%");
    return el;
  }

  _animateLinks(ms = 450) {
    const t0 = performance.now();
    const step = () => {
      this._applyLinks();
      if (performance.now() - t0 < ms) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  _tween(el, to) {
    const from = el._cur ?? el._w;
    el._w = to;
    if (from == null || !this._anim || Math.abs(from - to) < 1) { el._cur = to; el.textContent = fmtP(to); this._tw && this._tw.delete(el); return; }
    el._tw = { from, to, t0: performance.now(), dur: 700 };
    (this._tw = this._tw || new Set()).add(el);
    if (!this._twRaf) this._twRaf = requestAnimationFrame(this._twLoop);
  }

  _twLoop = (t) => {
    this._twRaf = null;
    for (const el of this._tw) {
      const k = el._tw;
      const x = clamp((t - k.t0) / k.dur, 0, 1);
      const v = k.from + (k.to - k.from) * (1 - Math.pow(1 - x, 3));
      el._cur = v; el.textContent = fmtP(v);
      if (x >= 1) { el._cur = k.to; this._tw.delete(el); }
    }
    if (this._tw.size) this._twRaf = requestAnimationFrame(this._twLoop);
  };

  _applyGuards(el, cfg, p) {
    if (!el) return;
    el.classList.toggle("warn", cfg.warn_above > 0 && p > cfg.warn_above);
    el.classList.toggle("hidden", cfg.hide_below > 0 && p < cfg.hide_below);
  }

  _consumer(cfg, id) {
    const kidP = [];
    (cfg.children || []).forEach((k, i) => kidP.push(this._consumer(k, `${id}_${i}`)));
    const kids = kidP.reduce((a, b) => a + b, 0);
    const own = cfg.entity ? this._p(cfg.entity) : null;
    const p = Math.max(0, own != null ? own : kids);
    const parts = [];
    if (kidP.length) parts.push(own != null ? this._t("inSub", { kw: fmtP(kids) }) : this._t("subCount", { n: kidP.length }));
    parts.push(...this._extras(cfg));
    kidP.forEach((kp, i) => {
      const el = this._nodes.get(`${id}_${i}`);
      if (el) el.style.setProperty("--pct", (p > 0 ? clamp((kp / p) * 100, 0, 100) : 0).toFixed(0) + "%");
    });
    if (this._config.sort_consumers) this._rank(kidP.map((v, i) => [`${id}_${i}`, v]));
    const el = this._setNode(id, { val: fmtP(p), w: p, sub: parts.join(" · "), active: p > 1 });
    this._applyGuards(el, cfg, p);
    return p;
  }

  _rank(pairs) {
    [...pairs].sort((a, b) => b[1] - a[1]).forEach(([id], idx) => {
      const el = this._nodes.get(id);
      if (el) el.style.order = String(idx);
    });
  }

  _update() {
    const h = this._hass, c = this._config;
    if (!h || !this._built) return;
    const flows = [];

    /* solar: invertoare + string-uri */
    let S = 0;
    c.solar.forEach((s, i) => {
      const id = "solar" + i;
      const strs = s.strings || [];
      const sp = strs.map((st) => Math.max(0, this._p(st.entity) ?? 0));
      const sum = sp.reduce((a, b) => a + b, 0);
      const own = s.entity ? this._p(s.entity) : null;
      const p = Math.max(0, own != null ? own : sum);
      strs.forEach((st, j) => {
        const parts = [];
        if (st.voltage_entity) parts.push(this._fmtState(st.voltage_entity));
        if (st.current_entity) parts.push(this._fmtState(st.current_entity));
        if (st.peak_power > 0) parts.push(Math.round((sp[j] / st.peak_power) * 100) + "% " + this._t("ofPeak"));
        const pct = st.peak_power > 0 ? (sp[j] / st.peak_power) * 100 : p > 0 ? (sp[j] / p) * 100 : 0;
        const el = this._setNode(`${id}_${j}`, { val: fmtP(sp[j]), w: sp[j], sub: parts.join(" · "), active: sp[j] > 1, pct });
        this._applyGuards(el, st, sp[j]);
      });
      const parts = [];
      if (s.peak_power > 0) parts.push(Math.round((p / s.peak_power) * 100) + "% " + this._t("ofPeak"));
      if (strs.length && own != null && sum > 0 && Math.abs(sum - own) / Math.max(sum, own) > 0.15 && Math.max(sum, own) > 200)
        parts.push(this._t("sumStrings") + " " + fmtP(sum));
      parts.push(...this._extras(s));
      const el = this._setNode(id, { val: fmtP(p), w: p, sub: parts.join(" · "), active: p > 1 });
      this._applyGuards(el, s, p);
      S += p;
      flows.push({ id, dir: "in", w: p });
    });

    /* retea */
    let g = 0;
    if (c.grid) {
      if (c.grid.import_entity || c.grid.export_entity) g = (this._p(c.grid.import_entity) || 0) - (this._p(c.grid.export_entity) || 0);
      else { g = this._p(c.grid.entity) || 0; if (c.grid.invert) g = -g; }
      const dirTxt = g > 1 ? this._t("import") : g < -1 ? this._t("export") : "";
      let gridSub;
      if (c.grid.import_energy_entity || c.grid.export_energy_entity) {
        const tot = [];
        if (c.grid.import_energy_entity) tot.push(`${this._t("importedToday")} ${this._fmtState(c.grid.import_energy_entity)}`);
        if (c.grid.export_energy_entity) tot.push(`${this._t("exportedToday")} ${this._fmtState(c.grid.export_energy_entity)}`);
        gridSub = [dirTxt, tot.join(" · ")].filter(Boolean).join("\n");
      } else gridSub = [dirTxt, ...this._extras(c.grid)].filter(Boolean).join(" · ");
      const el = this._setNode("grid", { val: fmtP(Math.abs(g)), w: Math.abs(g), sub: gridSub, active: Math.abs(g) > 1 });
      this._applyGuards(el, c.grid, Math.abs(g));
      flows.push({ id: "grid", dir: g >= 0 ? "in" : "out", w: Math.abs(g) });
    }

    /* baterii */
    let dischargeSum = 0, sinks = 0;
    c.batteries.forEach((b, i) => {
      let p = this._p(b.power_entity || b.entity) ?? 0;
      if (b.charge_positive === false) p = -p;
      const soc = b.soc_entity ? this._p(b.soc_entity) : null;
      const parts = [];
      if (soc != null) parts.push(Math.round(soc) + "%");
      parts.push(p > 1 ? this._t("charging") : p < -1 ? this._t("discharging") : this._t("idle"));
      if (b.capacity_kwh > 0 && soc != null && Math.abs(p) > 50) {
        const kwh = b.capacity_kwh;
        const hrs = p < 0
          ? (Math.max(0, soc - (b.min_soc || 0)) / 100) * kwh * 1000 / -p
          : ((100 - soc) / 100) * kwh * 1000 / p;
        const t = fmtDur(hrs);
        if (t) parts.push(p < 0 ? this._t("left") + " " + t : this._t("fullIn") + " " + t);
      }
      parts.push(...this._extras(b));
      const el = this._setNode("bat" + i, { val: fmtP(Math.abs(p)), w: Math.abs(p), sub: parts.join(" · "), active: Math.abs(p) > 1 });
      if (el) {
        el.classList.toggle("low", soc != null && soc < (b.low_soc ?? 15));
        el.classList.toggle("chg", p > 1);
        el.classList.toggle("dis", p < -1);
      }
      if (p < 0) dischargeSum += -p; else sinks += p;
      flows.push({ id: "bat" + i, dir: p >= 0 ? "out" : "in", w: Math.abs(p) });
    });

    /* statii auto */
    let evIn = 0;
    c.evs.forEach((e, i) => {
      const p = this._p(e.power_entity || e.entity) ?? 0;
      const soc = e.soc_entity ? this._p(e.soc_entity) : null;
      const parts = [];
      if (soc != null) parts.push(Math.round(soc) + "%");
      else if (p > 1) parts.push(this._t("charging"));
      parts.push(...this._extras(e));
      const el = this._setNode("ev" + i, { val: fmtP(Math.abs(p)), w: Math.abs(p), sub: parts.join(" · "), active: Math.abs(p) > 1 });
      this._applyGuards(el, e, Math.abs(p));
      if (el) el.classList.toggle("chg", p > 1);
      if (p < 0) evIn += -p; else sinks += p;
      flows.push({ id: "ev" + i, dir: p >= 0 ? "out" : "in", w: Math.abs(p) });
    });

    /* casa */
    sinks += Math.max(-g, 0);
    const sources = S + Math.max(g, 0) + dischargeSum + evIn;
    const homeCfg = c.home || {};
    const homeOwn = homeCfg.entity ? this._p(homeCfg.entity) : null;
    const home = Math.max(0, homeOwn != null ? homeOwn : sources - sinks);
    const autonomy = home > 1 ? clamp(((home - Math.max(g, 0)) / home) * 100, 0, 100) : 100;
    this._setNode("hub", { val: fmtP(home), w: home, sub: [`${this._t("autonomy")} ${Math.round(autonomy)}%`, ...this._extras(homeCfg)].join(" · "), active: home > 1 });

    /* consumatori */
    let topSum = 0;
    const top = [];
    c.consumers.forEach((cfg, i) => {
      const p = this._consumer(cfg, "c" + i);
      topSum += p; top.push(["c" + i, p]);
      flows.push({ id: "c" + i, dir: "out", w: p });
      const el = this._nodes.get("c" + i);
      if (el) el.style.setProperty("--pct", (home > 0 ? clamp((p / home) * 100, 0, 100) : 0).toFixed(0) + "%");
    });
    if (c.show_other) {
      const o = Math.max(0, home - topSum);
      const shown = o > 20 ? o : 0;
      this._setNode("other", { val: fmtP(shown), w: shown, active: shown > 1, pct: home > 0 ? (shown / home) * 100 : 0 });
      flows.push({ id: "other", dir: "out", w: shown });
    }
    if (c.sort_consumers) {
      this._rank(top);
      const o = this._nodes.get("other");
      if (o) o.style.order = "9999";
    }

    this._flows = flows;
    this._updateWeather();
    this._renderForecast();
    this._applyLinks();
  }

  /* ---------- linii de flux / sageti ---------- */
  _applyLinks() {
    if (!this._built || !this._flows) return;

    // sagetile din modul compact (sursele sunt deasupra hub-ului, restul dedesubt)
    this._flows.forEach(({ id, dir, w }) => {
      const el = this._nodes.get(id);
      const d = el && el.querySelector(":scope > .head > .dir");
      if (!d) return;
      const down = ["left", "top"].includes(el.dataset.side) ? dir === "in" : dir === "out";
      d.classList.toggle("up", !down);
      d.classList.toggle("on", w > 1);
    });
    if (this._compact) return;

    const sr = this._stage.getBoundingClientRect();
    const hubEl = this._nodes.get("hub");
    if (!sr.width || !hubEl) return;
    const hb = hubEl.getBoundingClientRect();
    const hc = { x: hb.left + hb.width / 2 - sr.left, y: hb.top + hb.height / 2 - sr.top };

    this._flows.forEach(({ id, dir, w }) => {
      const el = this._nodes.get(id);
      if (!el) return;
      let pair = this._links.get(id);
      if (!pair) {
        const ns = "http://www.w3.org/2000/svg";
        const base = document.createElementNS(ns, "path"); base.setAttribute("class", "base");
        const flow = document.createElementNS(ns, "path"); flow.setAttribute("class", "flow");
        this._svg.append(base, flow);
        pair = { base, flow }; this._links.set(id, pair);
      }
      const hidden = el.classList.contains("hidden");
      pair.base.style.display = pair.flow.style.display = hidden ? "none" : "";
      if (hidden) return;

      const a = el.querySelector(":scope > .head").getBoundingClientRect();
      const side = el.dataset.side;
      const ac = { x: a.left + a.width / 2 - sr.left, y: a.top + a.height / 2 - sr.top };
      let A, B, vertical = false;
      if (side === "left") { A = { x: a.right - sr.left, y: ac.y }; B = { x: hb.left - sr.left, y: clamp(ac.y, hb.top - sr.top + 14, hb.bottom - sr.top - 14) }; }
      else if (side === "right") { B = { x: hb.right - sr.left, y: clamp(ac.y, hb.top - sr.top + 14, hb.bottom - sr.top - 14) }; A = { x: a.left - sr.left, y: ac.y }; }
      else if (side === "top") {
        const nr = el.getBoundingClientRect();
        const ax = nr.left + nr.width / 2 - sr.left;
        vertical = true;
        A = { x: ax, y: nr.bottom - sr.top };
        B = { x: clamp(ax, hb.left - sr.left + 18, hb.right - sr.left - 18), y: hb.top - sr.top };
      }
      else { vertical = true; B = { x: clamp(ac.x, hb.left - sr.left + 18, hb.right - sr.left - 18), y: hb.bottom - sr.top }; A = { x: ac.x, y: a.top - sr.top }; }
      const from = dir === "in" ? A : B, to = dir === "in" ? B : A;
      let d;
      if (vertical) { const ym = (from.y + to.y) / 2; d = `M${from.x} ${from.y}C${from.x} ${ym} ${to.x} ${ym} ${to.x} ${to.y}`; }
      else { const xm = (from.x + to.x) / 2; d = `M${from.x} ${from.y}C${xm} ${from.y} ${xm} ${to.y} ${to.x} ${to.y}`; }
      pair.base.setAttribute("d", d);
      pair.flow.setAttribute("d", d);
      pair.flow.classList.toggle("on", w > 1);
      const col = getComputedStyle(el).getPropertyValue("--c").trim() || "#fff";
      pair.flow.style.stroke = col; pair.flow.style.color = col;
      pair.flow.style.strokeWidth = (2 + Math.min(3, Math.log10(w + 1) * 0.8)).toFixed(1);
      pair.flow.style.animationDuration = clamp(2.6 - Math.log10(w + 1) * 0.6, 0.6, 2.6).toFixed(2) + "s";
    });
  }

  /* ---------- vreme / fundal ---------- */
  _updateWeather() {
    const c = this._config, h = this._hass;
    const pv = c.preview || {};
    const wEnt = c.weather_entity ? h.states[c.weather_entity] : null;
    const cond = pv.weather || (wEnt ? wEnt.state : "sunny");
    const sun = c.sun_entity ? h.states[c.sun_entity] : null;
    const night = pv.night != null ? !!pv.night : sun ? sun.state === "below_horizon" : false;
    const sc = SCENES[cond] || SCENES.cloudy;
    if (!this._fxOn()) {
      clearTimeout(this._flashT);
      this._parts = []; this._mode = "off";
      this._setWx(cond, wEnt);
      return;
    }
    const theme = this._theme();
    const fx = FX[this._fxKind()];
    this._fx = fx;

    const [g1, g2] = SKY[sc.sky][night ? 1 : 0];
    const bg = this._bg;
    bg.style.setProperty("--g1", g1); bg.style.setProperty("--g2", g2);
    bg.style.setProperty("--sky-op", this._skyMode() === "full" ? 1 : theme === "neon" ? 0.24 : theme === "ha" ? 0.2 : fx.skyOp);
    bg.style.setProperty("--sun-c1", fx.sunC1); bg.style.setProperty("--sun-c2", fx.sunC2);
    bg.style.setProperty("--moon-c1", fx.moonC1); bg.style.setProperty("--moon-c2", fx.moonC2); bg.style.setProperty("--moon-glow", fx.moonGlow);
    const dark = ["rain", "pour", "storm"].includes(sc.sky);
    const cc = fx.cloud;
    bg.style.setProperty("--cloud", night ? (dark ? cc.nightDark : cc.night) : dark ? cc.dark : ["cloudy", "snow", "fog"].includes(sc.sky) ? cc.dull : cc.day);

    let sx = 0.5, sy = 0.25;
    if (pv.sun_elevation != null) { sy = 0.55 - (clamp(pv.sun_elevation, 0, 70) / 70) * 0.42; }
    else if (sun && sun.attributes.elevation != null) {
      const az = sun.attributes.azimuth ?? 180, el = sun.attributes.elevation;
      sx = clamp((az - 80) / 200, 0.05, 0.95); sy = 0.55 - (clamp(el, 0, 70) / 70) * 0.42;
    }
    const sunEl = bg.querySelector(".sun");
    sunEl.style.left = (sx * 100).toFixed(1) + "%"; sunEl.style.top = (sy * 100).toFixed(1) + "%";
    bg.style.setProperty("--sun", night ? 0 : sc.sun);
    bg.style.setProperty("--moon", night ? clamp(sc.sun * 1.1, 0, 1) : 0);
    bg.style.setProperty("--stars", night ? clamp(1 - sc.clouds / 6, 0.05, 1) * fx.stars : 0);

    bg.querySelectorAll(".clouds .c").forEach((el, i) => el.classList.toggle("on", i < sc.clouds));
    bg.querySelector(".fog").classList.toggle("on", !!sc.fog);

    const mode = sc.snow && sc.rain ? "mix" : sc.rain ? "rain" : sc.snow ? "snow" : sc.hail ? "hail" : null;
    const key = mode + ":" + (sc.rain || sc.snow || sc.hail || 0);
    if (key !== this._mode) { this._mode = key; this._buildParticles(sc); }

    clearTimeout(this._flashT);
    if (sc.flash) {
      const fire = () => {
        const f = this._bg.querySelector(".flash");
        f.classList.remove("go"); void f.offsetWidth; f.classList.add("go");
        this._flashT = setTimeout(fire, 4000 + Math.random() * 9000);
      };
      this._flashT = setTimeout(fire, 1500 + Math.random() * 3000);
    }

    this._setWx(cond, wEnt);
  }

  _skyMode() {
    const c = this._config || {};
    if (this._theme() === "weather") return "full";
    if (c.weather_effects === false) return "off";
    return ["full", "tint", "off"].includes(c.sky) ? c.sky : "full";
  }

  _fxOn() { return this._skyMode() !== "off"; }

  _fxKind() {
    const th = this._theme();
    if (th === "weather" || this._skyMode() === "full") return "weather";
    if (th === "light") return "light";
    if (th === "ha") {
      const card = this.shadowRoot.querySelector("ha-card");
      const m = /rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/.exec(card ? getComputedStyle(card).backgroundColor : "");
      if (m) return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 > 0.6 ? "light" : "dark";
    }
    return "dark";
  }

  _setWx(cond, wEnt) {
    const t = wEnt && wEnt.attributes.temperature != null ? `<b>${Math.round(wEnt.attributes.temperature)}°</b>` : "";
    this.shadowRoot.querySelector(".wx").innerHTML = `${t}<span>${esc((I18N[String(this._langTag()).toLowerCase().split("-")[0]] || I18N.en).cond[cond] || I18N.en.cond[cond] || cond)}</span>`;
  }

  _sizeCanvas() {
    if (!this._canvas || !this._bg) return;
    const w = this._bg.clientWidth, h = this._bg.clientHeight;
    if (w && (this._canvas.width !== w || this._canvas.height !== h)) {
      this._canvas.width = w; this._canvas.height = h;
      if (this._sceneForParticles) this._buildParticles(this._sceneForParticles);
    }
  }

  _buildParticles(sc) {
    this._sceneForParticles = sc;
    const w = this._canvas.width || 400, h = this._canvas.height || 300;
    const area = (w * h) / (400 * 300);
    const parts = [];
    const reduce = this._config.animations === false || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!reduce) {
      for (let i = 0; i < (sc.rain || 0) * area; i++) parts.push({ t: "r", x: Math.random() * w, y: Math.random() * h, l: 10 + Math.random() * 12, v: 9 + Math.random() * 7 });
      for (let i = 0; i < (sc.snow || 0) * area; i++) parts.push({ t: "s", x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4, v: 0.6 + Math.random() * 1.4, p: Math.random() * 6.28 });
      for (let i = 0; i < (sc.hail || 0) * area; i++) parts.push({ t: "h", x: Math.random() * w, y: Math.random() * h, r: 1.5 + Math.random() * 1.5, v: 10 + Math.random() * 6 });
    }
    this._parts = parts;
    if (parts.length && !this._raf && this.isConnected) this._raf = requestAnimationFrame(this._loop);
    if (!parts.length && this._ctx) this._ctx.clearRect(0, 0, w, h);
  }

  _loop = () => {
    this._raf = null;
    if (!this._parts.length || !this._ctx) return;
    const ctx = this._ctx, w = this._canvas.width, h = this._canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1.2;
    for (const p of this._parts) {
      if (p.t === "r") {
        ctx.strokeStyle = this._fx.rain;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.l * 0.22, p.y + p.l); ctx.stroke();
        p.y += p.v; p.x -= p.v * 0.22;
      } else if (p.t === "s") {
        ctx.fillStyle = this._fx.snow;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        p.y += p.v; p.p += 0.02; p.x += Math.sin(p.p) * 0.5;
      } else {
        ctx.fillStyle = this._fx.hail;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        p.y += p.v; p.x -= 1.5;
      }
      if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
      if (p.x < -20) p.x = w + 10;
    }
    this._raf = requestAnimationFrame(this._loop);
  };

  /* ---------- prognoza solara ---------- */
  _hourlyPoints(f) {
    let raw;
    if (f.energy) {
      const sum = {};
      Object.entries(this._fcData || {}).forEach(([eid, v]) => {
        if (f.entry_id && f.entry_id !== eid) return;
        Object.entries((v && v.wh_hours) || {}).forEach(([k, x]) => { sum[k] = (sum[k] || 0) + Number(x); });
      });
      raw = sum;
    } else {
      const st = this._hass.states[f.entity];
      if (!st) return [];
      raw = f.attribute ? st.attributes[f.attribute] : st.attributes;
    }
    const today = new Date().toDateString();
    const pts = [];
    if (Array.isArray(raw)) {
      raw.forEach((o) => {
        const t = new Date(o.period_start || o.datetime || o.time || o.period_end);
        const v = o.pv_estimate ?? o.value ?? o.power ?? o.wh;
        if (!isNaN(t) && v != null) pts.push({ t, v: Number(v) });
      });
    } else if (raw && typeof raw === "object") {
      Object.entries(raw).forEach(([k, v]) => {
        const t = new Date(k);
        if (!isNaN(t) && typeof v === "number") pts.push({ t, v });
      });
    }
    return pts.filter((p) => p.t.toDateString() === today).sort((a, b) => a.t - b.t);
  }

  _fetchHourly() {
    if (this._fcBusy || (this._fcAt && Date.now() - this._fcAt < 15 * 60e3)) return;
    this._fcBusy = true;
    this._hass.callWS({ type: "energy/solar_forecast" })
      .then((r) => { this._fcData = r || {}; })
      .catch(() => { this._fcData = {}; })
      .finally(() => { this._fcBusy = false; this._fcAt = Date.now(); this._renderForecast(); });
  }

  _renderForecast() {
    const f = this._config.forecast;
    const box = this.shadowRoot.querySelector(".fc");
    if (!f) { box.innerHTML = ""; return; }
    const chips = (f.items || []).map((it) =>
      `<div class="chip"><span>${esc(it.name)}</span><b>${esc(this._fmtState(it.entity))}</b></div>`).join("");
    let chart = "";
    if (f.hourly && (f.hourly.energy || f.hourly.entity)) {
      if (f.hourly.energy) this._fetchHourly();
      const pts = this._hourlyPoints(f.hourly);
      if (!pts.length && f.hourly.energy && this._fcAt) {
        chart = `<div class="chip" style="margin-top:8px"><span>${esc(this._t("hourlyNA"))}</span></div>`;
      }
      if (pts.length > 1) {
        const max = Math.max(...pts.map((p) => p.v), 1);
        const now = new Date();
        const n = pts.length;
        const first = !this._fcAnimated;
        this._fcAnimated = true;
        const bars = pts.map((p, i) =>
          `<i style="--k:${i};height:${Math.max(3, (p.v / max) * 100).toFixed(1)}%;opacity:${p.t < now ? 0.4 : 0.95}"></i>`).join("");
        const k = pts.findIndex((p) => p.t > now);
        let nowPct = 100;
        if (k === 0) nowPct = 0;
        else if (k > 0) nowPct = ((k - 1 + (now - pts[k - 1].t) / (pts[k].t - pts[k - 1].t)) / n) * 100;
        const lbl = (d) => d.toLocaleTimeString(NUM_LOCALE, { hour: "2-digit", minute: "2-digit" });
        chart = `<div class="hourly"><div class="hbars${first ? " first" : ""}">${bars}</div><div class="hnow" style="left:${nowPct.toFixed(1)}%"></div>${f.hourly.energy ? `<span class="hmax">max ${fmtP(max)}</span>` : ""}</div>
          <div class="hlbl"><span>${lbl(pts[0].t)}</span><span>${lbl(pts[n - 1].t)}</span></div>`;
      }
    }
    const html = `<h4>${esc(f.title || this._t("fcTitle"))}</h4><div class="chips">${chips}</div>${chart}`;
    if (html === this._fcHtml) return;
    this._fcHtml = html;
    box.innerHTML = html;
  }
}

/* =====================================================================
 *  EDITOR VIZUAL
 * ===================================================================== */
const T = (name) => ({ name, selector: { text: {} } });
const E = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
const IC = { name: "icon", selector: { icon: {} } };
const B = (name) => ({ name, selector: { boolean: {} } });
const N = (name, unit, max = 1000000) => ({ name, selector: { number: { min: 0, max, mode: "box", unit_of_measurement: unit } } });

const S_APPEAR = (t) => [
  { name: "theme", selector: { select: { mode: "dropdown", options: [
    { value: "weather", label: t("e_themeWeather") }, { value: "dark", label: t("e_themeDark") }, { value: "light", label: t("e_themeLight") },
    { value: "ha", label: t("e_themeHa") }, { value: "neon", label: t("e_themeNeon") }] } } },
  { name: "sky", selector: { select: { mode: "dropdown", options: [
    { value: "full", label: t("e_skyFull") }, { value: "tint", label: t("e_skyTint") }, { value: "off", label: t("e_skyOff") }] } } },
  B("animations"),
];
const S_GENERAL = (t) => [
  T("title"), E("weather_entity", "weather"), E("sun_entity", "sun"),
  { name: "mode", selector: { select: { mode: "dropdown", options: [
    { value: "auto", label: t("e_modeAuto") },
    { value: "full", label: t("e_modeFull") },
    { value: "compact", label: t("e_modeCompact") }] } } },
  { name: "language", selector: { select: { mode: "dropdown", options: [
    { value: "auto", label: t("e_langAuto") }, { value: "en", label: "English" }, { value: "ro", label: "Română" }] } } },
  B("show_other"), T("other_name"), B("sort_consumers"),
];
const S_HOME = [T("name"), E("entity"), IC];
const S_GRID = [T("name"), E("entity"), E("import_entity"), E("export_entity"), B("invert"), E("import_energy_entity"), E("export_energy_entity"), E("energy_entity"), IC];
const S_COLORS = [T("solar"), T("grid"), T("battery"), T("ev"), T("home"), T("load")];
const S_SOLAR = [T("name"), E("entity"), IC, N("peak_power", "W"), E("energy_entity"), E("forecast_entity"), B("collapsed")];
const S_STRING = [T("name"), E("entity"), E("voltage_entity"), E("current_entity"), N("peak_power", "W"), IC];
const S_BAT = [T("name"), E("power_entity"), E("soc_entity"), B("charge_positive"), N("capacity_kwh", "kWh", 10000), N("min_soc", "%", 100), N("low_soc", "%", 100), E("energy_entity"), IC];
const S_EV = [T("name"), E("power_entity"), E("soc_entity"), E("energy_entity"), IC];
const S_CONS = [T("name"), E("entity"), IC, E("energy_entity"), N("warn_above", "W"), N("hide_below", "W"), B("collapsed")];
const S_ACT = [
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "hold_action", selector: { ui_action: {} } },
];
const S_FC = [T("title")];
const S_FCI = [T("name"), E("entity")];
const S_HOURLY = [B("energy"), E("entity"), T("attribute"), T("entry_id")];

const DEFAULTS = {
  general: { mode: "auto", theme: "weather", sky: "full", language: "auto", show_other: true, sun_entity: "sun.sun", animations: true },
  bat: { charge_positive: true },
};

const LABELS = {
  en: {
    title: "Title", weather_entity: "Weather entity", sun_entity: "Sun entity", mode: "Display mode", language: "Language",
    show_other: "Show “Other loads”", other_name: "“Other loads” name", sort_consumers: "Sort consumers by power", animations: "Animations",
    name: "Name", entity: "Entity (power)", icon: "Icon", import_entity: "Import entity", export_entity: "Export entity", import_energy_entity: "Energy imported today (kWh)", export_energy_entity: "Energy exported today (kWh)",
    theme: "Theme", sky: "Sky background (day / night, sun, moon)", solar: "Solar", grid: "Grid", battery: "Battery", ev: "EV charger", home: "Home hub", load: "Consumers",
    invert: "Invert sign (positive = export)", energy_entity: "Energy today (kWh)", forecast_entity: "Forecast today",
    peak_power: "Peak power (W)", collapsed: "Collapsed by default", voltage_entity: "Voltage entity", current_entity: "Current entity",
    power_entity: "Power entity", soc_entity: "State of charge entity (%)", charge_positive: "Positive = charging",
    capacity_kwh: "Capacity (kWh)", min_soc: "Minimum level (%)", low_soc: "Warn below (%)",
    warn_above: "Warn above (W)", hide_below: "Hide below (W)", tap_action: "Tap action", hold_action: "Hold action",
    attribute: "Attribute with hourly values", energy: "Use forecast from the Energy dashboard (Forecast.Solar / Solcast)", entry_id: "Entry ID (optional, single inverter)",
  },
  ro: {
    title: "Titlu", weather_entity: "Entitate vreme", sun_entity: "Entitate soare", mode: "Mod afișare", language: "Limbă",
    show_other: "Arată „Alte consumuri”", other_name: "Nume „Alte consumuri”", sort_consumers: "Sortează consumatorii după putere", animations: "Animații",
    name: "Nume", entity: "Entitate (putere)", icon: "Pictogramă", import_entity: "Entitate import", export_entity: "Entitate export", import_energy_entity: "Energie importată azi (kWh)", export_energy_entity: "Energie exportată azi (kWh)",
    theme: "Temă", sky: "Fundal cer (zi / noapte, soare, lună)", solar: "Solar", grid: "Rețea", battery: "Baterie", ev: "Stație auto", home: "Casă (hub)", load: "Consumatori",
    invert: "Inversează semnul (pozitiv = export)", energy_entity: "Energie azi (kWh)", forecast_entity: "Prognoză azi",
    peak_power: "Putere de vârf (W)", collapsed: "Pliat implicit", voltage_entity: "Entitate tensiune", current_entity: "Entitate curent",
    power_entity: "Entitate putere", soc_entity: "Entitate nivel (%)", charge_positive: "Pozitiv = se încarcă",
    capacity_kwh: "Capacitate (kWh)", min_soc: "Nivel minim (%)", low_soc: "Avertizare sub (%)",
    warn_above: "Avertizează peste (W)", hide_below: "Ascunde sub (W)", tap_action: "Acțiune la atingere", hold_action: "Acțiune la apăsare lungă",
    attribute: "Atribut cu valorile orare", energy: "Folosește prognoza din Energy dashboard (Forecast.Solar / Solcast)", entry_id: "ID intrare (opțional, un singur invertor)",
  },
};

const EDSTYLE = `
:host { display: block; }
.sec, .item { border: 1px solid var(--divider-color, #ccc); border-radius: 10px; margin: 0 0 10px; overflow: hidden; }
.item { border-radius: 8px; margin: 8px 0; background: var(--card-background-color, transparent); }
details > summary { cursor: pointer; padding: 10px 12px; display: flex; align-items: center; gap: 8px; list-style: none; font-weight: 500; user-select: none; }
details > summary::-webkit-details-marker { display: none; }
details > summary::before { content: "▸"; display: inline-block; transition: transform .2s; opacity: .7; }
details[open] > summary::before { transform: rotate(90deg); }
.item > summary { font-weight: 400; padding: 8px 10px; }
.t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.body { padding: 4px 12px 12px; }
.btn { border: 1px solid var(--divider-color, #ccc); background: none; color: var(--primary-text-color); border-radius: 6px; padding: 3px 9px; cursor: pointer; font: inherit; line-height: 1.3; }
.btn:disabled { opacity: .35; cursor: default; }
.btn.add { color: var(--primary-color); border-style: dashed; margin-top: 6px; padding: 6px 12px; }
.btn.del { color: var(--error-color, #d33); }
h5 { margin: 16px 0 2px; font-size: .82rem; font-weight: 500; opacity: .7; }
.hint { font-size: .8rem; opacity: .7; margin: 4px 0 8px; }
.mini { margin-top: 8px; border-top: 1px solid var(--divider-color, #ccc); }
.mini > summary { padding: 8px 0; font-weight: 400; }
ha-form { display: block; margin-top: 8px; }
`;

const prune = (v) => {
  if (Array.isArray(v)) return v.map(prune).filter((x) => x !== undefined);
  if (v && typeof v === "object") {
    const o = {};
    Object.keys(v).forEach((k) => {
      const x = prune(v[k]);
      if (x === undefined || x === null || x === "" || (Array.isArray(x) && !x.length) || (typeof x === "object" && !Array.isArray(x) && !Object.keys(x).length)) return;
      o[k] = x;
    });
    return o;
  }
  return v;
};

class FluxEnergyCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._open = new Set(["appearance"]);
  }

  _langTag() { return langOf(this._config, this._hass); }
  _t(k, v) { return tr(this._langTag(), k, v); }

  setConfig(config) {
    const s = JSON.stringify(config);
    if (s === this._last) return;
    this._config = JSON.parse(s);
    this._last = s;
    this._render();
  }

  set hass(h) {
    this._hass = h;
    if (this._renderedLang && this._renderedLang !== this._langTag()) { this._render(); return; }
    this.shadowRoot.querySelectorAll("ha-form").forEach((f) => { f.hass = h; });
  }

  _emit() {
    const clean = prune(this._config);
    this._last = JSON.stringify(clean);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: clean }, bubbles: true, composed: true }));
  }

  _rerender() { this._render(); this._emit(); }

  /* creeaza un grup de ha-form care editeaza acelasi obiect (in loc) si raman sincronizate */
  _formGroup(obj, schemas, defaults = {}, onChange) {
    const forms = schemas.map((schema) => {
      const f = document.createElement("ha-form");
      f.hass = this._hass;
      f.schema = schema;
      f.computeLabel = (s) => (LABELS[String(this._langTag()).toLowerCase().split("-")[0]] || LABELS.en)[s.name] || LABELS.en[s.name] || s.name;
      f.data = { ...defaults, ...obj };
      return f;
    });
    forms.forEach((f) => f.addEventListener("value-changed", (e) => {
      e.stopPropagation();
      const nv = {};
      Object.entries(e.detail.value || {}).forEach(([k, v]) => {
        if (v === "" || v === undefined || v === null) return;
        if (k in defaults && v === defaults[k]) return;
        nv[k] = v;
      });
      Object.keys(obj).forEach((k) => delete obj[k]);
      Object.assign(obj, nv);
      forms.forEach((x) => { x.data = { ...defaults, ...obj }; });
      this._emit();
      if (onChange) onChange(obj);
    }));
    return forms;
  }

  _el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  _btn(txt, cls, fn, disabled) {
    const b = this._el("button", "btn " + cls, txt);
    b.type = "button"; b.disabled = !!disabled;
    b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); fn(); });
    return b;
  }

  _details(key, cls, title) {
    const d = this._el("details", cls);
    d.open = this._open.has(key);
    d.addEventListener("toggle", (e) => {
      if (e.target !== d) return;
      d.open ? this._open.add(key) : this._open.delete(key);
    });
    const s = this._el("summary");
    const t = this._el("span", "t", title);
    s.append(t);
    const body = this._el("div", "body");
    d.append(s, body);
    return { d, s, t, body };
  }

  _item(arr, i, key, title, fill) {
    const { d, s, t, body } = this._details(key, "item", title);
    s.append(
      this._btn("↑", "", () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; this._rerender(); }, i === 0),
      this._btn("↓", "", () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; this._rerender(); }, i === arr.length - 1),
      this._btn("✕", "del", () => { arr.splice(i, 1); this._rerender(); }),
    );
    fill(body, t);
    return d;
  }

  _actions(forms) {
    const m = this._el("details", "mini");
    m.append(this._el("summary", "", this._t("e_actions")), forms);
    return m;
  }

  _render() {
    const c = this._config;
    const r = this.shadowRoot;
    this._renderedLang = this._langTag();
    r.innerHTML = `<style>${EDSTYLE}</style>`;
    const root = this._el("div");
    r.append(root);

    const section = (key, title, fill) => {
      const { d, body } = this._details(key, "sec", title);
      fill(body);
      root.append(d);
    };

    const [fApp, fGen] = this._formGroup(c, [S_APPEAR((k) => this._t(k)), S_GENERAL((k) => this._t(k))], DEFAULTS.general);
    section("appearance", this._t("e_appearance"), (b) => {
      b.append(fApp, this._el("div", "hint", this._t("e_hintTheme")));
      b.append(this._el("h5", "", this._t("e_colors")));
      c.colors = c.colors || {};
      const [cf] = this._formGroup(c.colors, [S_COLORS]);
      b.append(cf, this._el("div", "hint", this._t("e_hintColors")));
    });
    section("general", this._t("e_general"), (b) => {
      b.append(fGen, this._el("div", "hint", this._t("e_hintCompact")));
    });

    section("home", this._t("e_home"), (b) => {
      c.home = c.home || {};
      const [f, a] = this._formGroup(c.home, [S_HOME, S_ACT]);
      b.append(f, this._actions(a));
      b.append(this._el("div", "hint", this._t("e_hintHome")));
    });

    section("solar", this._t("e_solar"), (b) => {
      c.solar = Array.isArray(c.solar) ? c.solar : c.solar ? [c.solar] : [];
      c.solar.forEach((s, i) => b.append(this._item(c.solar, i, "solar." + i, s.name || `${this._t("inverter")} ${i + 1}`, (body, t) => {
        const [f, a] = this._formGroup(s, [S_SOLAR, S_ACT], {}, (o) => { t.textContent = o.name || `${this._t("inverter")} ${i + 1}`; });
        body.append(f);
        body.append(this._el("h5", "", this._t("e_stringsH")));
        body.append(this._el("div", "hint", this._t("e_hintStrings")));
        s.strings = s.strings || [];
        s.strings.forEach((st, j) => body.append(this._item(s.strings, j, `solar.${i}.strings.${j}`, st.name || `${this._t("string")} ${j + 1}`, (bb, tt) => {
          const [sf] = this._formGroup(st, [S_STRING], {}, (o) => { tt.textContent = o.name || `${this._t("string")} ${j + 1}`; });
          bb.append(sf);
        })));
        body.append(this._btn(this._t("e_addString"), "add", () => { s.strings.push({ name: `${this._t("string")} ${s.strings.length + 1}` }); this._open.add("solar." + i); this._rerender(); }));
        body.append(this._actions(a));
      })));
      b.append(this._btn(this._t("e_addInverter"), "add", () => { c.solar.push({ name: `${this._t("inverter")} ${c.solar.length + 1}` }); this._rerender(); }));
    });

    section("grid", this._t("e_grid"), (b) => {
      if (!c.grid) { b.append(this._btn(this._t("e_addGrid"), "add", () => { c.grid = {}; this._open.add("grid"); this._rerender(); })); return; }
      const [f, a] = this._formGroup(c.grid, [S_GRID, S_ACT]);
      b.append(f, this._actions(a), this._btn(this._t("e_removeGrid"), "del", () => { delete c.grid; this._rerender(); }));
    });

    const listSection = (key, title, prop, schema, label, defaults = {}, addKey = "") => section(key, title, (b) => {
      c[prop] = Array.isArray(c[prop]) ? c[prop] : [];
      const arr = c[prop];
      arr.forEach((x, i) => b.append(this._item(arr, i, `${key}.${i}`, x.name || `${label} ${i + 1}`, (body, t) => {
        const [f, a] = this._formGroup(x, [schema, S_ACT], defaults, (o) => { t.textContent = o.name || `${label} ${i + 1}`; });
        body.append(f, this._actions(a));
      })));
      b.append(this._btn(this._t(addKey), "add", () => { arr.push({ name: `${label} ${arr.length + 1}` }); this._rerender(); }));
    });
    listSection("bat", this._t("e_batteries"), "batteries", S_BAT, this._t("battery"), DEFAULTS.bat, "e_addBattery");
    if (c.ev && !c.evs) { c.evs = c.ev; delete c.ev; }
    listSection("ev", this._t("e_evs"), "evs", S_EV, this._t("charger"), {}, "e_addCharger");

    section("cons", this._t("e_consumers"), (b) => {
      c.consumers = Array.isArray(c.consumers) ? c.consumers : [];
      const mk = (arr, i, key) => this._item(arr, i, key, arr[i].name || `${this._t("consumer")} ${i + 1}`, (body, t) => {
        const x = arr[i];
        const [f, a] = this._formGroup(x, [S_CONS, S_ACT], {}, (o) => { t.textContent = o.name || `${this._t("consumer")} ${i + 1}`; });
        body.append(f);
        body.append(this._el("h5", "", this._t("e_subH")));
        body.append(this._el("div", "hint", this._t("e_hintSub")));
        x.children = x.children || [];
        x.children.forEach((_, j) => body.append(mk(x.children, j, `${key}.children.${j}`)));
        body.append(this._btn(this._t("e_addSub"), "add", () => { x.children.push({ name: `${this._t("subConsumer")} ${x.children.length + 1}` }); this._open.add(key); this._rerender(); }));
        body.append(this._actions(a));
      });
      c.consumers.forEach((_, i) => b.append(mk(c.consumers, i, "cons." + i)));
      b.append(this._btn(this._t("e_addConsumer"), "add", () => { c.consumers.push({ name: `${this._t("consumer")} ${c.consumers.length + 1}` }); this._rerender(); }));
    });

    section("fc", this._t("e_forecast"), (b) => {
      if (!c.forecast) { b.append(this._btn(this._t("e_enableFc"), "add", () => { c.forecast = { title: this._t("fcTitle"), items: [] }; this._open.add("fc"); this._rerender(); })); return; }
      const fc = c.forecast;
      const [f] = this._formGroup(fc, [S_FC]);
      b.append(f);
      b.append(this._el("h5", "", this._t("e_valuesH")));
      fc.items = fc.items || [];
      fc.items.forEach((it, i) => b.append(this._item(fc.items, i, "fc.i" + i, it.name || `${this._t("value")} ${i + 1}`, (body, t) => {
        const [ff] = this._formGroup(it, [S_FCI], {}, (o) => { t.textContent = o.name || `${this._t("value")} ${i + 1}`; });
        body.append(ff);
      })));
      b.append(this._btn(this._t("e_addValue"), "add", () => { fc.items.push({ name: this._t("today") }); this._rerender(); }));
      b.append(this._el("h5", "", this._t("e_hourlyH")));
      b.append(this._el("div", "hint", this._t("e_hintHourly")));
      fc.hourly = fc.hourly || {};
      const [hf] = this._formGroup(fc.hourly, [S_HOURLY]);
      b.append(hf, this._btn(this._t("e_disableFc"), "del", () => { delete c.forecast; this._rerender(); }));
    });
  }
}

/* alias pentru configuratiile vechi (type: custom:flux-energy-card) */
class LegacyFluxEnergyCard extends FluxEnergyCard {}

if (!customElements.get("jello-flux-energy-card")) customElements.define("jello-flux-energy-card", FluxEnergyCard);
if (!customElements.get("jello-flux-energy-card-editor")) customElements.define("jello-flux-energy-card-editor", FluxEnergyCardEditor);
if (!customElements.get("flux-energy-card")) customElements.define("flux-energy-card", LegacyFluxEnergyCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((x) => x.type === "jello-flux-energy-card")) {
  window.customCards.push({
    type: "jello-flux-energy-card",
    name: "Jello Flux Energy Card",
    description: "Animated energy flow: inverters with PV strings, batteries, EV, consumer tree, solar forecast, weather background.",
    preview: false,
  });
}
console.info(`%c JELLO-FLUX-ENERGY-CARD %c ${VERSION} `, "background:#ffc83d;color:#000", "background:#222;color:#fff");
