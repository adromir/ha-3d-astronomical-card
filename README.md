# Home Assistant: 3D Astronomical Card

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![Three.js](https://img.shields.io/badge/Three.js-0.170.0-black.svg)](https://threejs.org/)

An interactive **WebGL / Three.js 3D Astronomical Observatory** Lovelace card for Home Assistant featuring self-contained **3D `.glb` models** for **Earth**, **Moon**, and **Sun**, real-time sunlight & lunar phase illumination, **Aurora Borealis / Australis** Kp-index rings, and an **astronomical events calendar**.

![3D Astronomical Card Preview](assets/preview.png)

## Why Use This Card?

- **Real 3D Models (`earth.glb`, `moon.glb`, `sun.glb`)**: Loaded via `THREE.GLTFLoader` from our shared `ha-threejs-resource` with seamless spherical PBR textures.
- **Interactive OrbitControls**: Rotate, tilt, and zoom freely around the Earth–Moon–Sun system.
- **Aurora Kp Forecast**: Dynamic polar aurora rings reacting to your configured Kp-index sensor (or demo Kp value).
- **62 Languages**: Automatically localized across all Home Assistant languages.

## Installation (HACS)

1. Install **Shared Three.js Resource** (`adromir/ha-threejs-resource`) in HACS first.
2. Open **HACS → Frontend → ⋮ → Custom repositories**.
3. Add `https://github.com/adromir/ha-3d-astronomical-card` with category **Dashboard / Lovelace**.
4. Install **3D Astronomical Card** and reload your browser.

## Example Configuration

```yaml
type: custom:astronomical-3d-card
sun_entity: sun.sun
kp_demo: 4.5
auto_rotate: true
show_events: true
```

## Disclaimer

Astronomical calculations and Aurora Kp previews are intended for smart home visualization and informational use.

## License

MIT License — Author: **Adromir** (<https://github.com/adromir>)
