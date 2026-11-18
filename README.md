# Walkable Portfolio

A first-person 3D portfolio you walk through instead of scroll. You land in a modern apartment and dev room. Every object holds part of you: the TV is About, the notebook on the dining table is Projects, the tablet is Skills, the workstation terminal is Contact. A window shows a quiet neighbourhood by day. At night the view turns into a cyberpunk city and the room switches to a neon night mode.

Built with **Vite and three.js only**. No backend, no UI framework, no model files required. All content comes from one config file, so you can make it yours in minutes.

## Features

- **One config file.** Name, role, bio, links, skills, projects, brainstorm notes, weather city and accent colour all live in `src/config/site.js`. Field names match [portfolio-template](https://github.com/Boy-Offi9/portfolio-template).
- **Day and night cycle.** A timeline scrubs the hour. By day the desk is a normal one-monitor setup. At night it grows into a multi-monitor rig with animated screens, a hologram projector and a drone, and the room fills with RGB lighting.
- **Outside the window.** A house, trees, a street with moving cars and wind turbines by day. A neon city with a monorail, billboards and a landmark tower with blinking lights at night.
- **Live weather.** Open-Meteo (no API key) drives clouds, rain on the glass and the temperature on the TV. Optionally sync the room to your city's local time.
- **Generated music.** Lo-fi by day and synthwave at night, synthesised with WebAudio. No audio files. The RGB lights pulse to the beat.
- **Procedural PBR textures.** Wood, plaster, concrete, marble, fabric, leather, brushed metal and more are generated in code at start-up. Photo textures, an HDRI and GLB models are optional.
- **Interactive details.** A pen writes each project into the notebook, a printer prints, the TV switches between a home screen and a project reel, and the terminal runs commands.
- **Loading screen.** A branded intro with a progress bar. It waits for textures, models and shader compilation, then a tap on **Enter** starts the walk and, if left ticked, the music.
- **Guided tour.** A spotlight walkthrough: the camera glides to each station, the screen dims and a glowing, scanner-style frame blooms around the TV, notebook, tablet, workstation, window and menu, with a short caption and step bar. The window step previews night, and the time is restored afterwards. Start it from the loading screen or the menu.
- **Shareable links.** The address bar follows you: `#/projects/2` is the notebook on page 2, `#/window?t=night` is the window at night. Menu, then **Share this view** copies the link (or opens the share sheet on a phone) with the current time of day. Opening a link starts at that spot after you tap Enter. Places: `about`, `projects`, `skills`, `contact`, `window`. Time: `t=night`, `t=day` or an hour such as `t=18.5`.
- **Text version.** A plain, accessible page with the same content: headings, lists, links, project images and videos. It opens from the loading screen (**Text version**), the menu, or the link `#/list`. It also appears automatically if the device has no WebGL. Screen readers and keyboards work, and Esc returns to the room.
- **Your own media.** A profile photo, project screenshots and videos, and your own MP3s in place of the generated music, all set in the config file.
- **Built for phones.** Touch joystick, tap to interact, quality presets and an adaptive guard that steps down when frames run slow.

## Quick start

```bash
git clone git@github.com:Boy-Offi9/walkable-portfolio.git
cd walkable-portfolio
npm install
npm run dev
```

`npm run dev` also serves on your local network, so you can open it on your phone over the same Wi-Fi. Production build:

```bash
npm run build     # static files in dist/
npm run preview   # serve dist/ locally
```

Requires Node 18 or newer and a browser with WebGL 2.

## Make it yours

Edit `src/config/site.js`. It is the only file you need to touch.

| Field                            | What it does                                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `name`, `role`, `tagline`, `bio` | Shown on the TV, in the menu and in the page title                                                          |
| `accentColor`                    | `"R G B"` with no commas. Reskins the UI and the world's neon                                               |
| `email`, `links`                 | Contact details shown in the terminal and the dock                                                          |
| `skills`                         | Tiles on the tablet and the TV, and sketch labels on the whiteboard                                         |
| `photo`, `favicon`               | Portrait shown on the TV, the About card and the loading screen, and the browser tab icon                   |
| `audio`                          | MP3 files that replace the generated music (see Your own media)                                             |
| `tour`                           | `false` removes the tour. Or give `about`, `projects`, `skills`, `contact` strings to replace a step's text |
| `ideas`                          | Starred brainstorm lines on the notebook's left page                                                        |
| `projects`                       | Any number (1 to about 10). Each one is a notebook page, a polaroid, a poster and a TV reel slide           |
| `weather`                        | `{ lat, lon, label }` for live weather, or `null` to turn it off                                            |
| `world`                          | `name` and `mark` (two letters) for the logo, `startHour`, `dayLengthSeconds`                               |
| `assets`                         | Optional HD textures, HDRI and GLB models (see below)                                                       |

Each project takes `title`, `role`, `year`, `description`, `tags`, `url`, and optionally `image`, `repo` or `video` (see Your own media).

## Your own media

Put files in `public/assets/` and use paths without a leading slash.

- **Profile.** `photo: "assets/profile/me.jpg"` replaces the initials on the TV, and also shows in the About card and the loading screen. A square or portrait crop of about 512 px works best. `favicon` sets the tab icon. For a résumé, add a link: `{ label: "Résumé", url: "assets/profile/resume.pdf" }`.
- **Projects.** `image` shows on the notebook page, the TV reel, the wall poster and the detail card. Use a landscape screenshot of about 1280x800. Large images are shrunk automatically. `repo: "owner/name"` uses the GitHub social preview when there is no `image`.
- **Video.** `video: "assets/video/orbit.mp4"` plays muted on the TV reel instead of the still image. Keep it a short loop, under about 5 MB, H.264. It is skipped on the Low tier and stops when you walk away from the TV.
- **Music.** `audio: { day: "assets/audio/day.mp3", night: ["assets/audio/n1.mp3", "assets/audio/n2.mp3"], volume: 0.8 }`. A list plays in order and repeats. Day and night crossfade with the timeline, and the lights pulse to the bass. Leave one empty to keep the generated track for that half of the day. Files stream, so they do not slow the loading screen, and a file that fails to load falls back to the generated music. Use music you have the rights to.
- **Link preview.** Social sites read tags without running scripts. To set a share card, add `<meta property="og:image" content="https://your-site/assets/og.jpg" />` to `index.html`.

## Controls

|          | Touch                            | Desktop                 |
| -------- | -------------------------------- | ----------------------- |
| Walk     | Hold the left half of the screen | `W A S D` or arrow keys |
| Look     | Drag the right half              | Drag with the mouse     |
| Interact | Tap the notebook, TV or remote   | Click them              |
| Menu     | Top-left button                  | Top-left button         |

Walking to a station zooms in slightly so small text is readable. Moving cancels the zoom.

The **Menu** opens a side panel with search, station shortcuts, the timeline, switches for detail cards and name tags, quick jumps (window view, daytime, cyber night, surprise me, live weather) and a **Quality** switch. Your choices are remembered.

### Terminal commands

At the workstation, type into the dock field:

```
help   whoami   ls   open <n>   theme cyber|rgb|matrix|vapor|amber   weather   clear
```

There is one more hidden theme to find.

## Quality and performance

The quality switch cycles **Auto, Low, Medium, High**.

| Tier   | What changes                                                    |
| ------ | --------------------------------------------------------------- |
| Low    | No shadows, half-resolution textures, no HD assets              |
| Medium | Throttled shadow updates                                        |
| High   | Adds neon bloom                                                 |
| Auto   | Picks a tier from your device and steps down if frames run slow |

Static furniture is merged per material at start-up, so the room costs a few dozen draw calls. Pass `noMerge: true` in the `buildWorld` options if you need to debug individual meshes.

## Optional HD assets

Everything works with no files. To upgrade the look, fill in `assets` in `src/config/site.js` and put files in `public/assets/`. Paths have no leading slash, for example `assets/textures/floor_color.jpg`.

- **Textures** for `floor`, `walls` and `desk`, each with `color`, `normal` and `rough` maps. Wall and wood textures are sized in real metres, so `repeat: [1, 1]` means one tile per 2 m on walls and 0.9 m on wood. Raise it to shrink the pattern.
- **Tiers.** Everything in `assets` loads on Medium and High. Put heavier files (2K or 4K textures, a bigger HDRI, extra models) in `assets.high` and they replace the base files on the High tier only, and a model with `tier: "high"` is skipped on Medium. Low loads none. Auto picks High on desktop and Medium on phones, so phone visitors get the light set unless they choose High in the menu. Switching up loads the heavier files on the fly. Switching down keeps what has already loaded until you reload.
- **HDRI** (`assets.hdri`): an equirectangular `.hdr` for real reflections.
- **Models**: GLB files with `position`, `rotationY` and `scale`. `replace: "chair"` hides the built-in office chair, and `blocker: [x0, x1, z0, z1]` adds an area visitors cannot walk through.
- **Fetch textures for you**: `npm run textures` downloads CC0 sets from Poly Haven into `public/assets/textures` and prints the snippet to paste into `site.js`. Poly Haven's API is free for non-commercial use only. For a commercial site, download the sets by hand from polyhaven.com and check the ids at the top of `scripts/fetch-textures.mjs`.
- **Budget for mobile**: 1024 px textures (KTX2 if you can) and a whole scene under about 5 to 8 MB. For models:
  `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 1024`

`npm install` copies the KTX2 and Draco decoders into `public/` automatically. Files that fail to load are skipped, so a missing file never breaks the page.

## Deploy

The build is static, so any static host works. `vite.config.js` uses `base: './'`, which keeps asset paths relative.

- **Vercel or Netlify:** import the repo. Build command `npm run build`, output directory `dist`.
- **GitHub Pages:** a workflow is included at `.github/workflows/deploy.yml` — every push to `main` builds and publishes automatically. Enable it once under **Settings → Pages → Source: GitHub Actions**. The site then serves at `https://boy-offi9.github.io/walkable-portfolio/` (subpath hosting works because `base` is `'./'` in `vite.config.js`).

Fonts (Exo 2 and Caveat) load from Google Fonts. Weather needs network access to Open-Meteo. Everything else works offline.

## Tuning the look

- **Light levels** live in the `TUNE` object at the top of `src/world.js`. `rgb` controls the night glow and `ceiling` the room light.
- **Night themes** are defined by `THEMES` in the same file. The accent colour in `site.js` drives the UI and neon.
- **Code style** is enforced with Prettier. Run `npm run format` before committing.

## Project structure

```
index.html            page shell: canvas, menu, side panel, dock
src/
  main.js             renderer, game loop, quality presets, camera, stations
  world.js            the whole 3D scene: room, props, outside, day/night, update loop
  materials.js        procedural PBR texture generators
  screens.js          animated canvas screens for the monitors
  ui.js               side panel, timeline, search, dock, detail cards
  controls.js         touch joystick, mouse and keyboard input
  labels.js           optional floating name tags
  music.js            WebAudio generative music
  weather.js          Open-Meteo client
  assets.js           optional HD textures, HDRI and GLB loading
  style.css           interface styles
  config/site.js      all your content
scripts/
  copy-decoders.mjs   copies KTX2 and Draco decoders into public/ on install
  fetch-textures.mjs  downloads CC0 texture sets from Poly Haven
public/assets/        your images, textures, models and HDRI
```

`src/world.js` is one large file with a one-line header per section: lights, sky dome, RGB system, room shell, stations, living area, dining table and notebook, workstation, room fill, wall decor, outside (day and night), time of day, weather and the update loop. Search for the header to jump to a section.

## License

[MIT](LICENSE)
