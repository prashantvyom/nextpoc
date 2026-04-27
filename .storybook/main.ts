import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/components/**/*.stories.@(ts|tsx)",
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
  ],
  "framework": "@storybook/nextjs-vite",
  viteFinal: async (config) => {
    const base = process.env.STORYBOOK_BASE_PATH;
    if (base) {
      const normalized = base.endsWith("/") ? base : `${base}/`;
      config.base = normalized;
    }
    return config;
  },
};
export default config;