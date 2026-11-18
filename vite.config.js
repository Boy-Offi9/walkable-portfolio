export default {
  base: './',
  server: { host: true },
  build: {
    chunkSizeWarningLimit: 900, // three.js core is ~885 kB minified; it's cached separately from app code
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/examples/jsm/libs/draco')) return 'decoders/draco';
          if (id.includes('meshopt_decoder')) return 'decoders/meshopt';
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
};
