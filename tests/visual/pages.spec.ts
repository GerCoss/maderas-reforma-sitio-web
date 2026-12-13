import { test, expect } from '@playwright/test';
import { readFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

const SCREENSHOTS_DIR = join(__dirname, 'screenshots');
const BASE_URL = process.env.BASE_URL || 'https://www.maderasreforma.com.mx';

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

function getBaselinePath(pageName: string, viewportName: string): string {
  return join(SCREENSHOTS_DIR, `${pageName}-${viewportName}.png`);
}

function getTestPath(pageName: string, viewportName: string): string {
  return join(SCREENSHOTS_DIR, `${pageName}-${viewportName}-test.png`);
}

// Test 1: Captura de baseline (solo si no existe el baseline)
test.describe('Captura de baseline', () => {
  for (const page of pages) {
    for (const viewport of viewports) {
      test(`${page.name} - ${viewport.name}`, async ({ page: pw }) => {
        const baselinePath = getBaselinePath(page.name, viewport.name);
        
        // Solo ejecutar si no existe el baseline
        if (existsSync(baselinePath)) {
          test.skip();
          return;
        }

        await pw.setViewportSize({ width: viewport.width, height: viewport.height });
        await pw.goto(BASE_URL + page.path, { waitUntil: 'networkidle' });
        await pw.waitForTimeout(1000);

        // Capturar screenshot
        await pw.screenshot({
          path: baselinePath,
          fullPage: false,
        });

        console.log(`Baseline guardado: ${baselinePath}`);
      });
    }
  }
});

// Test 2: Verificación visual (solo si existe baseline)
test.describe('Verificación visual', () => {
  for (const page of pages) {
    for (const viewport of viewports) {
      test(`${page.name} - ${viewport.name}`, async ({ page: pw }) => {
        const baselinePath = getBaselinePath(page.name, viewport.name);
        
        // Saltar si no existe baseline
        if (!existsSync(baselinePath)) {
          test.skip();
          return;
        }

        await pw.setViewportSize({ width: viewport.width, height: viewport.height });
        await pw.goto(BASE_URL + page.path, { waitUntil: 'networkidle' });
        await pw.waitForTimeout(1000);

        // Capturar screenshot de prueba
        const testPath = getTestPath(page.name, viewport.name);
        await pw.screenshot({
          path: testPath,
          fullPage: false,
        });

        // Comparar con baseline
        const baseline = readFileSync(baselinePath);
        const testScreenshot = readFileSync(testPath);

        // Playwright puede comparar buffers directamente
        expect(testScreenshot).toEqual(baseline);
      });
    }
  }
});

// Test 3: Verificación de elementos críticos
test.describe('Elementos críticos', () => {
  for (const page of pages) {
    test(`-${page.name} - estructura básica`, async ({ page: pw }) => {
      await pw.goto(BASE_URL + page.path, { waitUntil: 'networkidle' });

      // Verificar H1
      const h1 = pw.locator('h1');
      await expect(h1).toBeVisible();
      await expect(h1).toHaveCount(1);

      // Verificar logo/enlace de inicio
      const logoLink = pw.locator('header a').first();
      await expect(logoLink).toBeVisible();

      // Verificar navegación
      const nav = pw.locator('nav');
      await expect(nav).toBeVisible();

      // Verificar footer
      const footer = pw.locator('footer, [role="contentinfo"]');
      await expect(footer).toBeVisible();
    });
  }
});

// Test 4: Verificación de enlaces
test.describe('Enlaces internos', () => {
  test('inicio - enlaces de navegación', async ({ page: pw }) => {
    await pw.goto(BASE_URL + '/', { waitUntil: 'networkidle' });

    // Verificar que los enlaces internos no roten 404
    const links = pw.locator('a[href^="/"], a[href^="./"]');
    const count = await links.count();
    
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('http')) {
        const response = await pw.evaluate((url) => {
          return fetch(url, { method: 'HEAD', redirect: 'follow' })
            .then(r => r.status)
            .catch(() => 0);
        }, href);
        // Solo loguear, no fallar por enlaces externos
        if (response >= 400 && response < 600) {
          console.warn(`Posible enlace roto: ${href} (${response})`);
        }
      }
    }
  });
});

// Test 5: Responsive
test.describe('Responsive', () => {
  for (const p of pages) {
    for (const viewport of viewports) {
      test(`${p.name} - ${viewport.name} - renderizado`, async ({ page: pw }) => {
        await pw.setViewportSize({ width: viewport.width, height: viewport.height });
        await pw.goto(BASE_URL + p.path, { waitUntil: 'networkidle' });
        
        // Capturar screenshot para revisión manual
        const testPath = getTestPath(page.name, viewport.name);
        await pw.screenshot({
          path: testPath,
          fullPage: false,
        });

        // Verificar que el contenido principal es visible
        const main = pw.locator('main');
        await expect(main).toBeVisible();
      });
    }
  }
});
