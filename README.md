# Jello Flux Energy Card

An animated energy-flow card for Home Assistant. Unlimited inverters (with PV strings), batteries, EV chargers and a tree of consumers, a solar forecast panel, and a background that follows the real weather, sun position and time of day.

<p align="center">
  <img src="images/demo.gif" alt="Jello Flux Energy Card – animated demo" width="640">
</p>

![Jello Flux Energy Card – day](images/screenshot.png)

> All screenshots use demo data.

## Features

- **Solar on top** – any number of inverters; each can list its own **PV strings** (power, voltage, current, % of peak).
- **Grid, home, batteries, EV** – grid on the left, home hub in the middle, consumers and EV chargers on the right, batteries at the bottom.
- **Consumer tree** – any depth; a parent without an entity shows the sum of its children. Collapsible.
- **Animated** – staggered entrance, count-up numbers, flowing particles whose speed follows the power, ripple rings on active nodes, a spinning ring on the hub, animated expand/collapse.
- **Themes** – weather, dark, light, Home Assistant theme and neon, all on top of the live day / night sky, plus custom accent colors.
- **Live weather background** – day/night, sun position from `sun.sun`, clouds, rain, snow, hail, fog, lightning.
- **Solar forecast** – chips from any entities (e.g. Forecast.Solar) and an hourly chart from the Energy dashboard.
- **Visual editor** – everything is configurable from the UI (YAML also works).
- **Per-node actions** – `tap_action` / `hold_action` on every node (more-info, toggle, navigate, url, perform-action).
- **Compact mode** – single column with direction arrows; automatic on phones.
- **Extras** – warning threshold, auto-hide when idle, sort by power, battery time remaining, low-battery alert.

## Screenshots

### Night
![Night](images/night.png)

### The background follows the weather
Sunny · clear night · rain · snow (plus cloudy, fog, hail and thunderstorm). The sun is placed from `sun.sun` azimuth/elevation.

![Weather variants](images/weather.png)

### Themes
Pick a theme with `theme:` – `weather` (default), `dark`, `light`, `ha` (follows your Home Assistant theme) and `neon`. The theme styles the cards; the **sky behind them is the original live background** – day / night gradient, sun placed from `sun.sun`, moon and stars, clouds, rain, snow, hail, fog, lightning. Override the accent colors with `colors:`. Everything is in the visual editor under **Appearance**.

![Themes](images/themes.png)

![Light and neon on a phone](images/mobile-themes.png)

### Sky background
`sky: full` (default) is the original day / night sky on every theme. `sky: tint` keeps the theme background with a subtle sky tint and the weather effects on top, and `sky: off` gives a plain themed card. Left to right: `full`, `tint`, `off` (light theme).

![Sky modes](images/sky-modes.png)

### Compact mode (phones)
Single column with animated direction arrows. Used automatically below 460 px, or force it with `mode: compact`.

![Compact mode](images/mobile.png)

### Languages
English and Romanian are built in and chosen from your Home Assistant language (or `language: en | ro`). Romanian example:

![Romanian](images/screenshot-ro.png)

## Installation (HACS)

1. HACS → ⋮ → **Custom repositories**.
2. Add this repository URL, category **Dashboard**.
3. Install **Jello Flux Energy Card** and reload the browser.

HACS registers the resource for you. For a manual install, copy `dist/jello-flux-energy-card.js` to `/config/www/` and add `/local/jello-flux-energy-card.js` as a **JavaScript module** resource.

## Minimal example

```yaml
type: custom:jello-flux-energy-card
title: Energy
weather_entity: weather.home
solar:
  - name: Inverter
    entity: sensor.inverter_power
grid:
  entity: sensor.grid_power        # positive = import, negative = export
consumers:
  - name: House
    entity: sensor.house_power
```

## Full example

```yaml
type: custom:jello-flux-energy-card
title: Energy
weather_entity: weather.home
sun_entity: sun.sun
mode: auto                  # auto | full | compact
theme: weather              # weather | dark | light | ha | neon
sky: full                   # full | tint | off
# colors: { solar: "#ffb300", battery: "#00e676" }
sort_consumers: true

solar:
  - name: Roof inverter
    entity: sensor.inv1_power          # optional – otherwise the sum of the strings
    peak_power: 6000
    energy_entity: sensor.inv1_energy_today
    forecast_entity: sensor.energy_production_today
    strings:
      - name: String 1 (south)
        entity: sensor.pv1_power
        voltage_entity: sensor.pv1_voltage
        current_entity: sensor.pv1_current
        peak_power: 3000
      - name: String 2 (west)
        entity: sensor.pv2_power

grid:
  entity: sensor.grid_power
  import_energy_entity: sensor.grid_import_today
  export_energy_entity: sensor.grid_export_today

batteries:
  - name: Battery
    power_entity: sensor.battery_power
    soc_entity: sensor.battery_soc
    charge_positive: true             # false if positive means discharging
    capacity_kwh: 10
    low_soc: 15

evs:
  - name: Wallbox
    power_entity: sensor.wallbox_power
    soc_entity: sensor.car_soc

consumers:
  - name: Workshop
    collapsed: true
    children:
      - name: Compressor
        entity: sensor.compressor_power
        warn_above: 3500
      - name: Lights
        entity: sensor.lights_power
        hide_below: 20
  - name: Boiler
    entity: sensor.boiler_power
    tap_action: { action: toggle, entity: switch.boiler }
    hold_action: { action: navigate, navigation_path: /lovelace/boiler }

forecast:
  title: Solar forecast
  items:
    - { name: Today, entity: sensor.energy_production_today }
    - { name: Remaining, entity: sensor.energy_production_today_remaining }
    - { name: Tomorrow, entity: sensor.energy_production_tomorrow }
  hourly:
    energy: true                      # hourly chart from the Energy dashboard
```

## Options

### Card

| Option | Default | Description |
|---|---|---|
| `title` | – | Card title |
| `theme` | `weather` | `weather` (full-colour sky), `dark`, `light`, `ha` (Home Assistant theme), `neon` |
| `sky` | `full` | Sky behind the cards: `full` (original day / night sky), `tint` (subtle tint over the theme background), `off` (plain theme background). Always `full` for the `weather` theme |
| `colors` | – | Accent overrides: `solar`, `grid`, `battery`, `ev`, `home`, `load` (any CSS color) |
| `language` | `auto` | `auto` (Home Assistant language), `en`, `ro`. Other languages fall back to English – translations are welcome as pull requests |
| `weather_entity` | – | `weather.*` entity used for the background and temperature |
| `sun_entity` | `sun.sun` | Sun entity (day/night and sun position) |
| `mode` | `auto` | `auto` (compact below 460 px), `full`, `compact` |
| `animations` | `true` | Set `false` to turn off all card animations |
| `show_other` | `true` | Show an "other" node = home load − listed consumers |
| `other_name` | “Other loads” | Name of the "other" node (translated by default) |
| `sort_consumers` | `false` | Sort consumers by power at every level |
| `home` | – | `name`, `entity`, `icon`, actions. Without an entity the load is computed from sources minus sinks |
| `preview` | – | Testing: `weather: snowy`, `night: true`, `sun_elevation: 30` |

### Nodes (inverter, grid, battery, EV, consumer)

| Option | Applies to | Description |
|---|---|---|
| `name`, `icon` | all | Label and icon |
| `entity` | inverter, grid, consumer | Power sensor (W / kW) |
| `power_entity` | battery, EV | Power sensor |
| `import_entity`, `export_entity` | grid | Separate sensors instead of one signed sensor |
| `invert` | grid | Flip the sign (positive = export) |
| `import_energy_entity`, `export_energy_entity` | grid | Energy imported / exported today (kWh), shown under the node |
| `soc_entity` | battery, EV | State of charge (%) |
| `charge_positive` | battery | `true` (default): positive = charging |
| `capacity_kwh`, `min_soc` | battery | Enables "time remaining / full in" |
| `low_soc` | battery | Red alert below this level (default 15) |
| `peak_power` | inverter, string | Shows % of peak |
| `strings` | inverter | List of PV strings: `name`, `entity`, `voltage_entity`, `current_entity`, `peak_power` |
| `energy_entity` | all | Energy today, shown on the node |
| `forecast_entity` | inverter | Forecast for today, shown on the node |
| `warn_above` | consumer, string, EV, … | Pulses red above this power (W) |
| `hide_below` | consumer, string, EV, … | Hides the node under this power (W) |
| `children` | consumer | Sub-consumers (any depth) |
| `collapsed` | parents | Start collapsed |
| `tap_action`, `hold_action` | all | Standard actions; default tap = more-info |

### Forecast

| Option | Description |
|---|---|
| `forecast.title` | Panel title |
| `forecast.items` | List of `{ name, entity }` chips |
| `forecast.hourly.energy` | `true` – hourly chart from the Energy dashboard (needs a solar forecast added there) |
| `forecast.hourly.entry_id` | Optional – use one config entry only (e.g. one inverter) |
| `forecast.hourly.entity` / `attribute` | Alternative: entity attribute holding values per hour (timestamp → value dictionary or a Solcast list) |

## Forecast.Solar

Enabled by default in the integration: *estimated energy production – today / remaining today / tomorrow*. Use them in `forecast.items`; find the exact entity IDs in **Settings → Devices & services → Entities** by searching "Estimated energy production". The integration does not expose hourly values as a sensor, so use `hourly.energy: true` for the chart.

## Notes

- Requires a recent Home Assistant frontend (the editor uses the `ui_action` selector).
- Weather and flow particles can be disabled with `animations: false`; the card also respects the system "reduce motion" setting.
- The previous type `custom:flux-energy-card` still works as an alias.

## License

MIT
