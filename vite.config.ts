import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(async () => {
  const nodeFsModule = 'node:fs';
  const { existsSync, readFileSync } = await import(nodeFsModule);
  const configSource = readFileSync(new URL('./src/data/config.ts', import.meta.url), 'utf8');
  const cvPath = configSource.match(/export const CV_PATH = ['"]([^'"]+)['"];/)?.[1];

  if (!cvPath) {
    throw new Error('Could not read CV_PATH from src/data/config.ts.');
  }

  const publicFileUrl = new URL(`./public/${cvPath.replace(/^\/+/, '')}`, import.meta.url);

  return {
    plugins: [react()],
    define: {
      __CV_AVAILABLE__: JSON.stringify(existsSync(publicFileUrl)),
    },
  };
});
