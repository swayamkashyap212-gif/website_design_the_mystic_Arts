const http = require('http');
const fs = require('fs');
const path = require('path');
const dir = 'E:\\3d_website\\dist';
const mimeTypes = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let filePath = path.join(dir, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        fs.readFile(path.join(dir, 'index.html'), (e, c) => { res.writeHead(200, { 'Content-Type': 'text/html' }); res.end(c); });
      } else { res.writeHead(500); res.end('Error'); }
    } else { res.writeHead(200, { 'Content-Type': contentType }); res.end(content); }
  });
});
server.listen(8084, () => { console.log('Server running on http://localhost:8084'); });
