import { defineConfig } from 'rolldown';

// Split into multiple configs like NextJS does
export default [
  // First config: main entry points (like index.server.ts, index.client.ts, server/index.ts, etc)
  defineConfig({
    input: [
      'src/index.ts',
      'src/server.ts',
    ],

    output: {
      dir: 'build/cjs',
      format: 'cjs',
      sourcemap: true,
      esModule: 'if-default-prop',
      preserveModules: true,
      preserveModulesRoot: 'src',
      generatedCode: {
        preset: 'es2015',
      },
      externalLiveBindings: false,
    },

    external: ['external-package'],
  }),

  // Second config: other files (like config files that use __toESM for fs/path imports)
  defineConfig({
    input: [
      'src/config.ts',
      'src/common.ts',
    ],

    output: {
      dir: 'build/cjs',
      format: 'cjs',
      sourcemap: true,
      esModule: 'if-default-prop',
      preserveModules: true,
      preserveModulesRoot: 'src',
      generatedCode: {
        preset: 'es2015',
      },
      externalLiveBindings: false,
    },

    external: ['external-package'],
  }),
];

