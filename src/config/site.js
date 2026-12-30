// Edit this file to make the portfolio yours.
export const site = {
  name: 'Boy Offi9',
  role: 'Android & Full-stack Developer',
  tagline: 'Developer tools, Android libraries, and whatever is interesting enough to take apart.',
  bio: 'I build software across the stack — developer tools, Android libraries, reverse-engineering infrastructure, APIs, automation. Self-taught, and much of it happens on a phone running Termux. When something doesn\'t make sense, I take it apart until it does.',
  photo: '', // portrait for the TV, menu card and loading screen
  favicon: '', // tab icon, e.g. "assets/profile/icon.png"
  accentColor: '92 70 235',
  email: 'contact@boy-offi9-inc.my.id',
  links: [
    { label: 'GitHub', url: 'https://github.com/Boy-Offi9' },
    { label: 'Boy Offi9 Inc.', url: 'https://github.com/boy-offi9-inc' },
    { label: 'Email', url: 'mailto:contact@boy-offi9-inc.my.id' },
  ],
  skills: ['Java', 'Kotlin', 'Android', 'Jetpack Compose', 'JavaScript', 'TypeScript', 'Node.js', 'three.js', 'NestJS', 'Go', 'Termux', 'Reverse engineering'],
  // MP3 files under public/ replace the generated music. A string or a list that plays in order.
  audio: { day: [], night: [], volume: 0.8 },
  // Guided tour. Set to false to remove it, or override the text of a step.
  tour: { about: '', projects: '', skills: '', contact: '' },
  // Notebook brainstorm lines
  ideas: [
    'Live GitHub activity on the wall',
    'WebXR walk-through for headsets',
    'More SciFiKit HUD components',
    'Playfold player embeds in the notebook',
  ],
  projects: [
    {
      title: 'Tidepull',
      role: 'Author',
      year: '2026',
      description: 'A minimal, zero-dependency media downloader — HLS & DASH, yt-dlp-style format selection, resumable downloads, subtitles and a plugin API. One small CLI, stdlib only.',
      tags: ['TypeScript', 'CLI', 'HLS'],
      url: 'https://github.com/boy-offi9-inc/Tidepull',
      image: '',
      repo: 'boy-offi9-inc/Tidepull',
      video: '',
    },
    {
      title: 'SciFiKit',
      role: 'Author',
      year: '2026',
      description: 'Sci-fi UI for Android: chamfered HUD panels and glitch text, Compose-friendly. Zero dependencies.',
      tags: ['Kotlin', 'Android', 'Jetpack Compose'],
      url: 'https://github.com/boy-offi9-inc/scifi-ui-kit',
      image: '',
      repo: 'boy-offi9-inc/scifi-ui-kit',
      video: '',
    },
    {
      title: 'Playfold',
      role: 'Author',
      year: '2026',
      description: 'Tiny, framework-agnostic SDK for embedding media players — bring your own UI, React/Vue/vanilla all work.',
      tags: ['TypeScript', 'SDK', 'Media'],
      url: 'https://github.com/boy-offi9-inc/Playfold',
      image: '',
      repo: 'boy-offi9-inc/Playfold',
      video: '',
    },
    {
      title: 'reqkit',
      role: 'Author',
      year: '2026',
      description: 'Small, composable HTTP helpers — retry with backoff, timeouts, normalized errors, rate limiter, circuit breaker, response cache, SSE/NDJSON streams and mock fetch. Works alongside fetch/axios/anything.',
      tags: ['JavaScript', 'HTTP', 'Resilience'],
      url: 'https://github.com/boy-offi9-inc/reqkit',
      image: '',
      repo: 'boy-offi9-inc/reqkit',
      video: '',
    },
    {
      title: 'apk-unravel',
      role: 'Author',
      year: '2026',
      description: 'Decompile any APK into one readable report — permissions by risk, exported components, deep links, native libs, and URL/secret scanning. Works on Termux.',
      tags: ['JavaScript', 'Android', 'Reverse engineering'],
      url: 'https://github.com/boy-offi9-inc/apk-unravel',
      image: '',
      repo: 'boy-offi9-inc/apk-unravel',
      video: '',
    },
    {
      title: 'Walkable Portfolio',
      role: 'Author',
      year: '2026',
      description: 'A first-person, walkable 3D portfolio built with three.js and Vite — the world you are standing in right now.',
      tags: ['JavaScript', 'three.js', 'WebGL'],
      url: 'https://github.com/Boy-Offi9/walkable-portfolio',
      image: '',
      repo: 'Boy-Offi9/walkable-portfolio',
      video: '',
    },
  ],
  // Live weather and local time. Set to null to turn off.
  weather: { lat: 5.6037, lon: -0.1870, label: 'Accra' },

  // Optional HD assets. Leave "" to keep the built-in look. Files go in public/assets/, paths have no leading slash.
  assets: {
    hdri: '',
    floor: { color: '', normal: '', rough: '', repeat: [4, 5] },
    walls: { color: '', normal: '', rough: '', repeat: [1, 1] }, // 1 tile = 2 m
    desk: { color: '', normal: '', rough: '', repeat: [1, 1] }, // 1 tile = 0.9 m
    // Heavier files for the High tier. Any slot left empty falls back to the files above.
    high: {
      hdri: '',
      floor: { color: '', normal: '', rough: '', repeat: [4, 5] },
      walls: { color: '', normal: '', rough: '', repeat: [1, 1] },
      desk: { color: '', normal: '', rough: '', repeat: [1, 1] },
      models: [],
    },
    // Add tier: "high" to a model to load it on the High tier only.
    models: [
      // { url: "assets/models/chair.glb", position: [-1.07, 0, -3.45], rotationY: 0.35, scale: 1,
      //   replace: "chair",
      //   blocker: [-1.5, -0.6, -3.9, -3.0]
      // },
    ],
  },
  world: {
    name: 'Boy Offi9',
    mark: 'BO', // two letters
    subtitle: 'Dev room',
    startHour: 10.5, // 0-24
    dayLengthSeconds: 120, // seconds per day
  },
};
