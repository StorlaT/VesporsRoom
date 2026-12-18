const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = path.resolve(__dirname, '..');
const port = Number(process.env.DP361_REVIEW_PORT || 4178);

const types = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function localAddresses() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((address) => address && (address.family === 'IPv4' || address.family === 4) && !address.internal)
    .map((address) => address.address);
}

function send(response, filePath) {
  fs.createReadStream(filePath)
    .on('error', () => {
      if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Review resource unavailable');
    })
    .pipe(response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
    }));
}

const server = http.createServer((request, response) => {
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
    send(response, path.join(root, 'tests', 'fixtures', 'personal-archives', 'dp035-r1-directory.json'));
    return;
  }
  if (url.pathname === '/data/characters/mara-kestrel.json') {
    send(response, path.join(root, 'tests', 'fixtures', 'personal-archives', 'dp035-r1-mara-kestrel.json'));
    return;
  }

  if (url.pathname === '/dp361-review/' || url.pathname === '/dp361-review') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(`<!doctype html><html><head><meta charset="utf-8"><title>DP-03.6.1 Personal History Review</title></head><body><main><h1>DP-03.6.1 Personal History Review</h1><p>Use Mara Kestrel in the Personal Archives application.</p><p><a href="/">Open Vespor's Room</a></p><p><a href="/dp361-r1-review/">DP-03.6.1-R1 visual evidence</a></p></main></body></html>`);
    return;
  }

  if (url.pathname === '/dp361-r1-review/' || url.pathname === '/dp361-r1-review') {
    const generatedRoot = path.join(root, 'visual-candidates', 'generated');
    fs.readdir(generatedRoot, { withFileTypes: true }, (readError, entries) => {
      if (readError) {
        response.writeHead(500).end('R1 review gallery unavailable');
        return;
      }
      const runNames = entries.filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
        .reverse();
      const run = runNames.includes('r1e-refined-final') ? 'r1e-refined-final' : runNames.find((name) => {
          const directory = path.join(generatedRoot, name);
          const images = fs.readdirSync(directory).filter((file) => /^dp0361-r1-vr-.*\.png$/.test(file));
          return images.length >= 10;
        });
      if (!run) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
          .end('<title>DP-03.6.1-R1 Review</title><h1>No R1 capture run found</h1>');
        return;
      }
      const images = fs.readdirSync(path.join(generatedRoot, run))
        .filter((name) => /^dp0361-r1-vr-.*\.png$/.test(name))
        .sort();
      const cards = images.map((name) => (
        `<article class="capture-card"><h2>${name.replace(/^dp0361-r1-vr-/, '').replace(/\.png$/, '').replace(/-/g, ' ')}</h2><a href="/visual-candidates/generated/${run}/${name}" target="_blank" rel="noopener"><img src="/visual-candidates/generated/${run}/${name}" alt="${name}"></a><p><a href="/visual-candidates/generated/${run}/${name}" target="_blank" rel="noopener">View original resolution</a></p></article>`
      ));
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html><html><head><meta charset="utf-8"><title>DP-03.6.1-R1 Review Gallery</title><style>body{margin:0;background:#02070d;color:#eafcff;font-family:ui-monospace,monospace}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(18rem,1fr));align-items:start;gap:1.25rem;padding:1rem}article{max-width:100%;border:1px solid #4f91a1;padding:.75rem}article a{display:block}article img{display:block;width:auto;max-width:100%;height:auto}h1,h2{margin:.5rem 0}p{margin:.75rem 0 0}p a{color:#69bfd0}</style></head><body><h1>DP-03.6.1-R1 Review Gallery</h1><main>${cards.join('')}</main></body></html>`);
    });
    return;
  }

  const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  const filePath = path.resolve(root, relative);
  const allowed = filePath === path.join(root, 'index.html') ||
    filePath.startsWith(path.join(root, 'assets') + path.sep) ||
    filePath.startsWith(path.join(root, 'css') + path.sep) ||
    filePath.startsWith(path.join(root, 'js') + path.sep) ||
    filePath.startsWith(path.join(root, 'data') + path.sep) ||
    filePath.startsWith(path.join(root, 'visual-candidates', 'generated') + path.sep);
  if (!allowed) {
    response.writeHead(403).end('Review server allowlist denied this path');
    return;
  }
  fs.realpath(filePath, (error, realPath) => {
    if (error) {
      response.writeHead(error.code === 'ENOENT' ? 404 : 500).end(error.code === 'ENOENT' ? 'Not found' : 'Review resource unavailable');
      return;
    }
    const allowedReal = realPath === path.join(root, 'index.html') ||
      realPath.startsWith(path.join(root, 'assets') + path.sep) ||
      realPath.startsWith(path.join(root, 'css') + path.sep) ||
      realPath.startsWith(path.join(root, 'js') + path.sep) ||
      realPath.startsWith(path.join(root, 'data') + path.sep) ||
      realPath.startsWith(path.join(root, 'visual-candidates', 'generated') + path.sep);
    if (!allowedReal) {
      response.writeHead(403).end('Review server allowlist denied this path');
      return;
    }
    send(response, realPath);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`DP-03.6.1 Personal History review server: http://127.0.0.1:${port}`);
  for (const address of localAddresses()) console.log(`Physical-device address: http://${address}:${port}`);
  console.log(`Review entry: http://127.0.0.1:${port}/dp361-review/`);
  console.log('Only synthetic fixtures are injected. Production character data remains unchanged.');
});
