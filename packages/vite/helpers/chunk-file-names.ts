// Runtimes compile `.mjs` of 32 KiB or more off the JS thread.
export const chunkFileNames = '[name]-[hash].mjs';

// `assets/` is the app's own static copy of `src/assets`.
export const assetFileNames = 'bundle-assets/[name]-[hash][extname]';
