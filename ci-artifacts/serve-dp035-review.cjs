const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = path.resolve(__dirname, '..');
const port = Number(process.env.DP035_REVIEW_PORT || 4176);
const directoryFixture = path.join(root, 'tests', 'fixtures', 'personal-archives', 'dp035-r1-directory.json');
const fixtures = new Map([
  ['ember-test.json', 'dp034-ember-test.json'],
  ['archive-alpha.json', 'dp034-archive-alpha.json'],
  ['broken-mark.json', 'dp034-broken-mark.json'],
  ['mara-kestrel.json', 'dp035-r1-mara-kestrel.json']
]);

const servedRoots = [
  path.join(root, 'css'),
  path.join(root, 'js'),
  path.join(root, 'assets'),
  path.join(root, 'visual-candidates', 'generated')
];

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function isWithin(candidate, directory) {
  const relative = path.relative(directory, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

function localAddresses() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((address) => address && (address.family === 'IPv4' || address.family === 4) && !address.internal)
    .map((address) => address.address);
}

function sendFile(response, filePath) {
  fs.createReadStream(filePath)
    .on('error', () => {
      if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Review resource unavailable');
    })
    .pipe(response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
    }));
}

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let url;
  try {
    url = new URL(request.url, 'http://127.0.0.1');
  } catch {
    response.writeHead(400).end('Invalid request');
    return;
  }

  if (url.pathname === '/data/characters.json') {
    sendFile(response, directoryFixture);
    return;
  }

  if (url.pathname === '/dp035-r1-review/' || url.pathname === '/dp035-r1-review') {
    const generatedRoot = path.join(root, 'visual-candidates', 'generated');
    try {
      const runDirectories = (await fs.promises.readdir(generatedRoot, { withFileTypes: true }))
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
        .reverse();
      const runDirectory = runDirectories.find((name) => {
        const directory = path.join(generatedRoot, name);
        return fs.existsSync(directory) &&
          fs.readdirSync(directory).some((file) => /^dp035-r1-vr-/.test(file));
      });
      if (!runDirectory) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
          .end('<title>DP-03.5-R1 Review</title><h1>No generated capture run found</h1>');
        return;
      }
      const directory = path.join(generatedRoot, runDirectory);
      const images = (await fs.promises.readdir(directory))
        .filter((name) => /^dp035-r1-vr-.*\.png$/.test(name))
        .sort();
      const cards = images.map((name) => (
        `<article><h2>${name.replace(/^dp035-r1-vr-/, '').replace(/\.png$/, '')}</h2><img src="/visual-candidates/generated/${runDirectory}/${name}" alt="${name}"></article>`
      ));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><title>DP-03.5-R1 Review Gallery</title><style>body{margin:0;background:#02070d;color:#eafcff;font-family:ui-monospace,monospace}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:1rem;padding:1rem}article{border:1px solid #4f91a1;padding:.75rem}img{display:block;width:100%;height:auto}h1,h2{margin:.5rem 0}</style></head><body><h1>DP-03.5-R1 Review Gallery</h1><main>${cards.join('')}</main></body></html>`);
    } catch (error) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
        .end('Review gallery unavailable');
    }
    return;
  }

  if (url.pathname === '/dp035-r2-review/' || url.pathname === '/dp035-r2-review') {
    const generatedRoot = path.join(root, 'visual-candidates', 'generated');
    try {
      const runDirectories = (await fs.promises.readdir(generatedRoot, { withFileTypes: true }))
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
        .reverse();
      const runDirectory = runDirectories.find((name) => {
        const directory = path.join(generatedRoot, name);
        return fs.existsSync(directory) &&
          fs.readdirSync(directory).some((file) => /^dp035-r2-vr-/.test(file));
      });
      if (!runDirectory) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
          .end('<title>DP-03.5-R2 Review</title><h1>No R2 capture run found</h1>');
        return;
      }
      const directory = path.join(generatedRoot, runDirectory);
      const images = (await fs.promises.readdir(directory))
        .filter((name) => /^dp035-r2-vr-.*\.png$/.test(name))
        .sort();
      const cards = images.map((name) => (
        `<article><h2>${name.replace(/^dp035-r2-vr-/, '').replace(/\.png$/, '')}</h2><img src="/visual-candidates/generated/${runDirectory}/${name}" alt="${name}"></article>`
      ));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><title>DP-03.5-R2 Review Gallery</title><style>body{margin:0;background:#02070d;color:#eafcff;font-family:ui-monospace,monospace}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:1rem;padding:1rem}article{border:1px solid #4f91a1;padding:.75rem}img{display:block;width:100%;height:auto}h1,h2{margin:.5rem 0}</style></head><body><h1>DP-03.5-R2 Review Gallery</h1><main>${cards.join('')}</main></body></html>`);
    } catch {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
        .end('R2 review gallery unavailable');
    }
    return;
  }

  const match = /^\/data\/characters\/([a-z0-9-]+\.json)$/.exec(url.pathname);
  if (match) {
    const fixtureName = fixtures.get(match[1]);
    if (!fixtureName) {
      response.writeHead(404, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: 'Synthetic record unavailable' }));
      return;
    }
    sendFile(response, path.join(root, 'tests', 'fixtures', 'personal-archives', fixtureName));
    return;
  }

  const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  const filePath = path.resolve(root, relativePath);
  if (!isWithin(filePath, root)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  if (filePath !== path.join(root, 'index.html') &&
      filePath !== path.join(root, 'data', 'hotspots.json') &&
      !servedRoots.some((directory) => isWithin(filePath, directory))) {
    response.writeHead(403).end('Review server allowlist denied this path');
    return;
  }

  try {
    const realPath = await fs.promises.realpath(filePath);
    if (realPath !== path.join(root, 'index.html') &&
        realPath !== path.join(root, 'data', 'hotspots.json') &&
        !servedRoots.some((directory) => isWithin(realPath, directory))) {
      response.writeHead(403).end('Review server allowlist denied this path');
      return;
    }
    const stat = await fs.promises.stat(realPath);
    const resolved = stat.isDirectory() ? path.join(realPath, 'index.html') : realPath;
    await fs.promises.stat(resolved);
    sendFile(response, resolved);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end(error.code === 'ENOENT' ? 'Not found' : 'Review resource unavailable');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`DP-03.5 synthetic dossier review server: http://127.0.0.1:${port}`);
  for (const address of localAddresses()) console.log(`Physical-device address: http://${address}:${port}`);
  console.log('Only synthetic fixtures are injected. Production character data remains unchanged.');
});
