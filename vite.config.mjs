export default {
  base: './',
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: 'src/index.html',
        exemple: 'src/pages/exemple.html',
      }
    }
  }
};