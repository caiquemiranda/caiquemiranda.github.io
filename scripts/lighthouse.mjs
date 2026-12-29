// Mede as páginas principais e falha se alguma nota ficar abaixo do mínimo.
import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';

const minimo = 95;
const porta = 4322;
const base = `http://localhost:${porta}`;
const paginas = ['/', '/en/', '/projetos/horizon-planner/'];

const servidor = spawn(
  process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'preview', '--port', String(porta)],
  { stdio: 'ignore' },
);
let chrome;
let falhou = false;

try {
  for (let i = 0; ; i++) {
    if (
      await fetch(base).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    if (i > 60) throw new Error('O servidor não iniciou.');
    await new Promise((ok) => setTimeout(ok, 250));
  }
  chrome = await launch({
    chromePath: process.env.CHROME_PATH ?? chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-sandbox'],
  });
  // Uma página por vez: medições simultâneas distorcem o desempenho.
  for (const pagina of paginas) {
    const { lhr } = await lighthouse(base + pagina, {
      port: chrome.port,
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    });
    const notas = Object.values(lhr.categories).map((c) => [c.title, Math.round(c.score * 100)]);
    console.log(pagina, notas.map(([nome, nota]) => `${nome}: ${nota}`).join(' | '));
    if (notas.some(([, nota]) => nota < minimo)) {
      falhou = true;
      for (const a of Object.values(lhr.audits)) {
        if (a.score !== null && a.score < 0.9)
          console.log(`  ${a.id}: ${a.displayValue ?? a.title}`);
      }
    }
  }
} finally {
  try {
    chrome?.kill();
  } catch {
    // No Windows, a pasta temporária do navegador pode continuar em uso por instantes.
  }
  servidor.kill();
}

if (falhou) {
  console.error(`Há notas abaixo de ${minimo}.`);
  process.exitCode = 1;
}
