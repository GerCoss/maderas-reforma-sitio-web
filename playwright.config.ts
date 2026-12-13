import { defineConfig, devices } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://www.maderasreforma.com.mx';
const SCREENSHOTS_DIR = 'tests/visual/screenshots';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 812 },
];

const pages = [
  { name: 'inicio', path: '/' },
  { name: 'cortes', path: '/cortes-de-melamina-y-mdf.html' },
  { name: 'cimbra', path: '/renta-de-cimbra-en-iztapalapa.html' },
];

export default defineConfig({
  testDir: 'tests/visual',
  timeout: 60000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: BASE_URL,
    screenshot: 'off',
    trace: 'off',
  },
  projects: [
    {
      name: 'visual',
      testMatch: /pages\.spec\.ts/,
    },
  ],
});
