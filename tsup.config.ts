import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    utils: 'src/utils/index-utils.ts',
    conversions: 'src/conversions/index.ts',
  },
  // "type": "module" → ESM gets .js/.d.ts, CJS gets .cjs/.d.cts
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: false,
  clean: true,
  outDir: 'dist',
  treeshake: true,
});
