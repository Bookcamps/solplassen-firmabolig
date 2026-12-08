import { defineConfig } from 'vite';

// Preserve the existing inline CSS exactly through the toolchain upgrade.
export default defineConfig({ build: { cssMinify: false } });
