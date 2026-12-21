# Changelog

## 1.3.0
- **Themes**: `weather` (default), `dark`, `light`, `ha`, `neon`, plus `colors` to override accents. The sky behind the cards is the original live day / night background on every theme (`sky: full | tint | off`).
- Visual editor: new **Appearance** section with theme, sky background, animations and accent colors.
- Grid: `import_energy_entity` and `export_energy_entity` show energy imported and exported today.
- Renamed to **Jello Flux Energy Card** (`custom:jello-flux-energy-card`). The old `custom:flux-energy-card` type still works as an alias.
- Animations: staggered entrance, count-up numbers, ripple rings on active nodes, charging/discharging icon states, spinning ring on the home hub whose speed follows the load, animated expand/collapse of sub-trees, one-time grow animation for the forecast chart. Respects `prefers-reduced-motion`; `animations: false` turns them off.
- English / Romanian interface for the card and the visual editor (`language: auto | en | ro`).
- Sun glow now stays in the upper half of the sky; connection lines fan out along the hub edge.
- Screenshots and an animated demo in the README.
- HACS packaging (`hacs.json`, validation and release workflows).

## 1.2.0
- New layout: solar on top, grid left, consumers + EV on the right, batteries at the bottom.
- Hourly forecast from the Energy dashboard (`energy/solar_forecast`).
- Fixed sun/moon position.

## 1.1.0
- Visual editor, per-node `tap_action` / `hold_action`, compact mode, PV strings per inverter, warnings, auto-hide, sorting, battery time estimate.

## 1.0.0
- First version.
