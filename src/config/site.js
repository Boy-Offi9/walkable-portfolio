// Edit this file to make the portfolio yours.
// This repo ships demo content so you can see the shape of everything.
// Swap these values for your own and you are done.
export const site = {
  name: 'Jordan Avery',
  role: 'Full-Stack Developer',
  tagline: 'Building small tools that do one thing well.',
  bio: 'Sample bio: replace this with a couple of lines about what you build and what keeps you curious. The TV reads this as About, and the menu card uses the shorter tagline.',
  photo: '', // portrait for the TV, menu card and loading screen
  favicon: '', // tab icon, e.g. "assets/profile/icon.png"
  accentColor: '92 70 235',
  email: 'you@example.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/octocat' },
    { label: 'Website', url: 'https://example.com' },
    { label: 'Email', url: 'mailto:you@example.com' },
  ],
  skills: ['TypeScript', 'React', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'Docker', 'three.js', 'Rust', 'GraphQL'],
  // MP3 files under public/ replace the generated music. A string or a list that plays in order.
  audio: { day: [], night: [], volume: 0.8 },
  // Guided tour. Set to false to remove it, or override the text of a step.
  tour: { about: '', projects: '', skills: '', contact: '' },
  // Notebook brainstorm lines
  ideas: [
    'Ship a side project every month',
    'Try WebGPU for the window scene',
    'Open-source more internal tools',
    'Write about what I learn',
  ],
  projects: [
    {
      title: 'Nimbus Notes',
      role: 'Author',
      year: '2026',
      description: 'Sample project: a local-first notes app with end-to-end sync and a tiny plugin system.',
      tags: ['TypeScript', 'React', 'Local-first'],
      url: 'https://github.com/octocat/Nimbus-Notes',
      image: '',
      repo: 'octocat/Nimbus-Notes',
      video: '',
    },
    {
      title: 'Pulseboard',
      role: 'Author',
      year: '2026',
      description: 'Sample project: a self-hosted status page with alerting, uptime checks and a clean embed widget.',
      tags: ['Go', 'Docker', 'Monitoring'],
      url: 'https://github.com/octocat/Pulseboard',
      image: '',
      repo: 'octocat/Pulseboard',
      video: '',
    },
    {
      title: 'Tinyqueue',
      role: 'Author',
      year: '2025',
      description: 'Sample project: a zero-dependency job queue on top of SQLite, safe to run behind a small VPS.',
      tags: ['Node.js', 'SQLite', 'Queues'],
      url: 'https://github.com/octocat/tinyqueue',
      image: '',
      repo: 'octocat/tinyqueue',
      video: '',
    },
    {
      title: 'Mapkit Lite',
      role: 'Author',
      year: '2025',
      description: 'Sample project: a lightweight map rendering layer with vector tiles and smooth pinch zoom.',
      tags: ['WebGL', 'Maps', 'TypeScript'],
      url: 'https://github.com/octocat/mapkit-lite',
      image: '',
      repo: 'octocat/mapkit-lite',
      video: '',
    },
    {
      title: 'Formstone',
      role: 'Author',
      year: '2025',
      description: 'Sample project: schema-driven forms with inline validation and accessible keyboard flows.',
      tags: ['React', 'Forms', 'A11y'],
      url: 'https://github.com/octocat/formstone',
      image: '',
      repo: 'octocat/formstone',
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
  weather: { lat: 40.7128, lon: -74.006, label: 'New York' },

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
    name: 'Jordan Avery',
    mark: 'JA', // two letters
    subtitle: 'Dev room',
    startHour: 10.5, // 0-24
    dayLengthSeconds: 120, // seconds per day
  },
};
