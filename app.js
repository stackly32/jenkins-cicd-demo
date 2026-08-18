const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>Jenkins CI/CD Deployment Successful!</h1>');
});

server.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});
