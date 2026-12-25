const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Welcome to Node.js HTTP Server</h1><p>Experiment 3 is running successfully.</p>');
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
