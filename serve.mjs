import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const page = new URL('index.html', import.meta.url);
const server = createServer(async (req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) {
    return res.writeHead(404).end();
  }
  if (!['GET', 'HEAD'].includes(req.method)) {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  }
  try {
    const body = await readFile(page);
    res
      .writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': body.length,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      })
      .end(body);
  } catch (error) {
    console.error(error);
    res.writeHead(500).end();
  }
});
server.listen(8080, '127.0.0.1', () => console.log('Atlas: http://127.0.0.1:8080'));
