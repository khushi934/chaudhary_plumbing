import http from 'http';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = 4173;

const ROUTES = [
  '/',
  '/about',
  '/services',
  '/portfolio',
  '/contact',
  '/pipe-leakage-repair-basti',
  '/bathroom-plumbing-basti',
  '/tap-repair-basti',
  '/drainage-repair-basti',
  '/water-tank-plumbing-basti',
  '/sanitary-fitting-basti',
  '/general-plumbing-maintenance-basti',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function findLocalBrowserExecutable() {
  const envPath = process.env.PUPPETEER_EXECUTABLE_PATH || process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) {
    return envPath;
  }

  const candidates = [];
  if (process.platform === 'win32') {
    const programFiles = process.env.ProgramFiles || 'C:\\Program Files';
    const programFilesX86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    candidates.push(
      path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFilesX86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(programFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe')
    );
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser'
    );
  }

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  // Fallback to Puppeteer cache directory if present
  const puppeteerCacheDir = path.join(os.homedir(), '.cache', 'puppeteer', 'chrome');
  if (fs.existsSync(puppeteerCacheDir)) {
    const versions = fs.readdirSync(puppeteerCacheDir).sort().reverse();
    for (const ver of versions) {
      const exeName = process.platform === 'win32' ? 'chrome.exe' : 'chrome';
      const nestedDir = path.join(puppeteerCacheDir, ver);
      for (const sub of fs.readdirSync(nestedDir)) {
        const exePath = path.join(nestedDir, sub, exeName);
        if (fs.existsSync(exePath)) return exePath;
      }
    }
  }

  return null;
}

async function launchBrowser() {
  const isServerlessLinux = process.platform === 'linux' && (process.env.VERCEL || process.env.CI || !findLocalBrowserExecutable());

  if (isServerlessLinux) {
    chromium.setGraphicsMode = false;
    const executablePath = await chromium.executablePath();
    console.log(`🔧 Using @sparticuz/chromium executable: ${executablePath}`);
    return puppeteer.launch({
      args: chromium.args,
      defaultViewport: { width: 1280, height: 800 },
      executablePath,
      headless: 'shell',
    });
  }

  const localExecutable = findLocalBrowserExecutable();
  if (!localExecutable) {
    throw new Error(
      'No Chrome/Chromium executable found for local prerendering. Install Chrome/Edge or set PUPPETEER_EXECUTABLE_PATH.'
    );
  }

  console.log(`🔧 Using local browser executable: ${localExecutable}`);
  return puppeteer.launch({
    executablePath: localExecutable,
    headless: true,
    defaultViewport: { width: 1280, height: 800 },
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
}

function createStaticServer(templatePath) {
  return http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(DIST_DIR, safePath);

    if (!path.extname(filePath) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      try {
        const data = fs.readFileSync(templatePath);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(data);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Template Not Found');
      }
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    try {
      const data = fs.readFileSync(filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    }
  });
}

async function prerender() {
  console.log('🚀 Starting pre-rendering for SEO...');

  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ dist directory not found! Run "vite build" first.');
    process.exit(1);
  }

  const templatePath = path.join(DIST_DIR, 'index.template.html');
  const originalIndexPath = path.join(DIST_DIR, 'index.html');
  fs.copyFileSync(originalIndexPath, templatePath);

  const server = createStaticServer(templatePath);
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`📡 Local preview server running on http://localhost:${PORT}`);

  let browser;
  const seenTitles = new Set();

  try {
    browser = await launchBrowser();
    const page = await browser.newPage();

    page.on('pageerror', (err) => {
      console.error('❌ Page runtime error during prerender:', err);
    });

    await page.setRequestInterception(true);
    page.on('request', (request) => {
      const url = request.url();
      if (url.startsWith(`http://localhost:${PORT}`) || url.startsWith('data:')) {
        request.continue();
      } else {
        request.abort();
      }
    });

    for (const route of ROUTES) {
      const targetUrl = `http://localhost:${PORT}${route}`;
      console.log(`⚡ Prerendering: ${route} ...`);

      await page.goto(targetUrl, { waitUntil: 'networkidle0', timeout: 30000 });

      await page.waitForFunction(() => {
        const root = document.getElementById('root');
        return root && root.children.length > 0 && root.textContent.trim().length > 0;
      }, { timeout: 10000 });

      await new Promise((r) => setTimeout(r, 250));

      const meta = await page.evaluate(() => {
        const root = document.getElementById('root');
        const desc = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
        const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        const h1 = document.querySelector('h1')?.textContent?.trim() || '';
        return {
          title: document.title,
          desc,
          canonical,
          h1,
          hasContent: Boolean(root && root.innerHTML.trim().length > 100),
        };
      });

      if (!meta.hasContent) {
        throw new Error(`Prerendered HTML for route "${route}" is blank.`);
      }
      if (!meta.title || !meta.desc || !meta.canonical) {
        throw new Error(`Missing required SEO metadata on route "${route}".`);
      }
      if (seenTitles.has(meta.title)) {
        throw new Error(`Duplicate title detected on route "${route}": "${meta.title}"`);
      }
      seenTitles.add(meta.title);

      const content = await page.content();

      let targetFile;
      if (route === '/') {
        targetFile = originalIndexPath;
      } else {
        const outDir = path.join(DIST_DIR, route.replace(/^\//, ''));
        if (!fs.existsSync(outDir)) {
          fs.mkdirSync(outDir, { recursive: true });
        }
        targetFile = path.join(outDir, 'index.html');
      }

      fs.writeFileSync(targetFile, content, 'utf8');
      console.log(
        `✅ Saved: ${path.relative(DIST_DIR, targetFile)} | Title: "${meta.title}" | Canonical: ${meta.canonical}`
      );
    }

    console.log('🎉 All 12 pages successfully pre-rendered for search engines!');
  } catch (error) {
    console.error('❌ Prerendering error:', error);
    process.exitCode = 1;
  } finally {
    if (fs.existsSync(templatePath)) {
      fs.unlinkSync(templatePath);
    }
    if (browser) await browser.close();
    server.close();
  }
}

prerender();
