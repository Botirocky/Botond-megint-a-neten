# Botond megint a neten

My personal website: [botondmegintaneten.hu](https://botondmegintaneten.hu).

The current design is a "circuit diagram": the page is drawn like a schematic, with an exploded view of the Raspberry Pi 4 that runs my home server.

## Sections

- **About me**
- **The server:** the Raspberry Pi 4 and what runs on it
- **Projects**
- **How I work**
- **Contact**

## Structure

| Path | What it is |
|---|---|
| `index.html` | Current site in Hungarian |
| `en/index.html` | English version |
| `old/` | Previous design |
| `old/retro/` | The retro design before that |
| `service-worker.js`, `manifest.webmanifest` | Installable as a PWA, works offline |
| `.well-known/security.txt` | Security contact |

## Deploy

Plain static files, no build step. GitHub Pages publishes the site on every push to `main` (`.github/workflows/static.yml`).
