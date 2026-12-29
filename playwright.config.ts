import { defineConfig } from '@playwright/test';

export const porta = 4321;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${porta}`,
    // Para usar o Edge ou o Chrome já instalado: PW_CHANNEL=msedge
    channel: process.env['PW_CHANNEL'],
    // A animação da abertura fica parada, menos nos testes que tratam dela.
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: `npm run preview -- --port ${porta}`,
    port: porta,
    reuseExistingServer: !process.env['CI'],
  },
});
