# ArchMC-ping-searched-v2 · Global Proxy & Ping Radar

An interactive world-map latency radar for **ArchMC** that lets players click any region or glowing server node to inspect live ping and copy the fastest regional proxy IP.

## Features
- **Interactive SVG World Map:** Click any continent (`NA`, `EU`, `AS`, `AU`) or animated radar pin to inspect regional latency.
- **Live Browser Latency Scanner:** Automatically probes ArchMC regional proxies (`play.arch.mc`, `eu.arch.mc`, `as.arch.mc`, `au.arch.mc`) and highlights the fastest region for your connection.
- **1-Click IP Copy:** Copy the selected proxy IP straight to your clipboard.
- **Zero-Build Static Setup:** Runs directly on GitHub Pages using plain HTML5, CSS3, SVG, and Vanilla JavaScript.

## Repository Structure
```text
ArchMC-ping-searched-v2/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── ping.js
```

## Regional Proxies Covered

| Region | Proxy IP | Server Hub |
| :--- | :--- | :--- |
| **North America (Main)** | `play.arch.mc` | US East / Central |
| **Europe** | `eu.arch.mc` | Frankfurt / London |
| **Asia** | `as.arch.mc` | Singapore / Tokyo |
| **Oceania / Australia** | `au.arch.mc` | Sydney, NSW |

## Attribution & Credits
- **Original Regional Ping Concept:** Created by **[HeowoiblerieMC (Heowiee)](https://github.com)** in **[HeowoiblerieMC/ArchSearch](https://github.com/ArchSearch)** — used with explicit permission.
- **v2 Upgrade:** Interactive SVG world radar map, animated sonar pulses, automatic lowest-ping detection, and 1-click IP copy.

## Deployment (GitHub Pages)
1. Push all files to the `main` branch of `ArchMC-ping-searched-v2`.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
