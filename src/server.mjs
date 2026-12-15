import './build.mjs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
const root = resolve('dist');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.xml':'application/xml','.txt':'text/plain','.mp4':'video/mp4','.avif':'image/avif','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const flag = process.argv.indexOf('--port');
const port = Number(flag >= 0 ? process.argv[flag + 1] : process.env.PORT || 5173);
createServer(async (req, res) => {
  try {
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + route, extname(route) ? '' : 'index.html');
    if (!file.startsWith(root + sep)) throw new Error();
    if (extname(file) === '.mp4') {
      const { size } = await stat(file);
      const headers = {'Content-Type':'video/mp4', 'Accept-Ranges':'bytes'};
      let start = 0;
      let end = size - 1;
      if (req.headers.range) {
        const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        if (range && range[1]) {
          start = Number(range[1]);
          if (range[2]) end = Math.min(Number(range[2]), end);
        } else if (range && range[2]) {
          start = Math.max(0, size - Number(range[2]));
        } else {
          start = size;
        }
        if (start > end || start >= size) {
          res.writeHead(416, {'Content-Range':'bytes */' + size});
          res.end();
          return;
        }
        headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
      }
      headers['Content-Length'] = end - start + 1;
      res.writeHead(req.headers.range ? 206 : 200, headers);
      if (req.method === 'HEAD') res.end();
      else {
        const stream = createReadStream(file, {start, end});
        stream.on('error', error => res.destroy(error));
        res.on('close', () => stream.destroy());
        stream.pipe(res);
      }
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, {'Content-Type': types[extname(file)] || 'application/octet-stream'});
    res.end(body);
  } catch {
    res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(await readFile(resolve(root, '404.html')));
  }
}).listen(port, '0.0.0.0', () => console.log('Preview available at http://localhost:' + port));
