import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const port = 5000;
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(root, url === '/' ? '/index.html' : url);
  if (!filePath.startsWith(root)) { res.statusCode = 403; res.end('forbidden'); return; }
  fs.stat(filePath, (err, st) => {
    if (err) { res.statusCode = 404; res.end('not found'); return; }
    if (st.isDirectory()) filePath = path.join(filePath, 'index.html');
    fs.createReadStream(filePath).pipe(res);
  });
});
server.listen(port, ()=> console.log('serve-dist running on', port));
process.on('SIGINT', ()=> server.close());
