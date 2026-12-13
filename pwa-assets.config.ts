import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';

const cream = '#fffdf7';

// Source: public/icon.svg (cream rounded square + static-colour emblem).
// Generated files land next to it in public/.
export default defineConfig({
  headLinkOptions: { preset: '2023' },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: cream } },
    // Emblem at about 80% of the apple icon.
    apple: { ...minimal2023Preset.apple, padding: 0.05, resizeOptions: { background: cream } },
  },
  images: ['public/icon.svg'],
});
