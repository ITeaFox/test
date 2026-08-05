const http = require('http');
const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  console.log(`[info] ${new Date().toISOString()} ${req.method} ${req.url}`);
  if (req.url === '/boom') {
    console.error(`[error] ${new Date().toISOString()} handler failed: TypeError: cannot read property 'id' of undefined`);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('internal error\n');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('mcp test app is alive\n');
}).listen(port, '0.0.0.0', () => console.log(`[info] listening on ${port}`));

setInterval(() => {
  console.log(`[info] heartbeat ${new Date().toISOString()}`);
}, 30000);

setInterval(() => {
  console.error(`[error] ${new Date().toISOString()} scheduled job failed: ECONNREFUSED 10.0.0.5:5432`);
}, 60000);
