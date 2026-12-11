import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
const pdf = readFileSync(new URL('./workshop-scan-practice.pdf', import.meta.url));
createServer((req, res) => {
  if (req.url !== '/Workshop.pdf') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {'Content-Type': 'application/pdf', 'Content-Disposition': 'inline; filename="Workshop.pdf"', 'Content-Length': pdf.length});
  res.end(pdf);
}).listen(8937, '127.0.0.1');
