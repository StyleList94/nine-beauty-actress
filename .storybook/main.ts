import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  addons: [
    '@storybook/addon-links',
    '@storybook/addon-onboarding',
    '@storybook/addon-themes',
    '@storybook/addon-docs',
    '@storybook/addon-mcp',
  ],

  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  staticDirs: ['../public'],

  async viteFinal(viteConfig) {
    const { mergeConfig, defineConfig } = await import('vite');
    const { default: tailwindcss } = await import('@tailwindcss/vite');

    return mergeConfig(
      viteConfig,
      defineConfig({
        plugins: [tailwindcss()],
      }),
    );
  },
  storySorts: [
    {
      order: [
        'Introduce',
        'UI',
        ['Layout', ['Header', 'MainContainer', 'Footer']],
        'Utility',
        '*',
      ],
    },
  ],
};
export default config;
