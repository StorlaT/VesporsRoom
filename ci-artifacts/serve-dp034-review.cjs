const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = path.resolve(__dirname, '..');
const port = Number(process.env.DP034_REVIEW_PORT || 4175);
const directoryFixture = path.join(root, 'tests', 'fixtures', 'personal-archives', 'dp034-review-directory.json');
const personalFileFixtures = new Map([
  ['ember-test.json', 'dp034-ember-test.json'],
  ['archive-alpha.json', 'dp034-archive-alpha.json'],
  ['broken-mark.json', 'dp034-broken-mark.json']
]);
const servedRoots = [
  path.join(root, 'css'),
  path.join(root, 'js'),
  path.join(root, 'assets'),
  path.join(root, 'visual-candidates', 'dp034-personal-file')
];
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

function isWithin(candidate, directory) {
  const relative = path.relative(directory, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

function isServedPath(candidate) {
  return candidate === path.join(root, 'index.html') ||
    candidate === path.join(root, 'data', 'hotspots.json') ||
    servedRoots.some((directory) => isWithin(candidate, directory));
}

function localAddresses() {
  return Object.values(os.networkInterfaces())
    .flat()
    .filter((address) => address &&
      (address.family === 'IPv4' || address.family === 4) &&
      !address.internal)
    .map((address) => address.address);
}

function sendFile(response, filePath, status = 200) {
  fs.createReadStream(filePath)
    .on('error', (error) => {
      console.error(`Review server could not read ${filePath}:`, error);
      if (!response.headersSent) response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Review resource unavailable');
    })
    .pipe(response.writeHead(status, {
      'Cache-Control': 'no-store',
      'Content-Type': contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
    }));
}

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end('Method not allowed');
    return;
  }

  let url;
  let relativePath;
  try {
    url = new URL(request.url, 'http://127.0.0.1');
    relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
  } catch (error) {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Invalid request path');
    return;
  }

  if (url.pathname === '/data/characters.json') {
    sendFile(response, directoryFixture);
    return;
  }

  if (url.pathname === '/favicon.ico') {
    response.writeHead(204).end();
    return;
  }

  const characterMatch = /^\/data\/characters\/([a-z0-9-]+\.json)$/.exec(url.pathname);
  if (characterMatch) {
    const fixtureName = personalFileFixtures.get(characterMatch[1]);
    if (!fixtureName) {
      response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
        .end(JSON.stringify({ error: 'Synthetic Personal File unavailable' }));
      return;
    }
    sendFile(response, path.join(root, 'tests', 'fixtures', 'personal-archives', fixtureName));
    return;
  }

  let filePath = path.resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Forbidden');
    return;
  }
  if (!isServedPath(filePath)) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Review server allowlist denied this path');
    return;
  }

  try {
    const realPath = await fs.promises.realpath(filePath);
    if (!isServedPath(realPath)) {
      response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Review server allowlist denied this path');
      return;
    }
    const stat = await fs.promises.stat(realPath);
    if (stat.isDirectory()) filePath = path.join(realPath, 'index.html');
    else filePath = realPath;
    const fileStat = await fs.promises.stat(filePath);
    if (!fileStat.isFile() || !isServedPath(filePath)) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    sendFile(response, filePath);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    console.error('Review server request failed:', error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Review resource unavailable');
  }
});

server.on('error', (error) => {
  console.error('DP-03.4 review server failed:', error);
  process.exitCode = 1;
});

server.listen(port, '0.0.0.0', () => {
  console.log(`DP-03.4 synthetic review server: http://127.0.0.1:${port}`);
  for (const address of localAddresses()) {
    console.log(`Physical-device address: http://${address}:${port}`);
  }
  console.log('Gallery: /visual-candidates/dp034-personal-file/');
  console.log('Production data/characters.json remains unchanged; only synthetic fixtures are served.');
});
