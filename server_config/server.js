const http = require('http');

const server = http.createServer ((req, res) => {  
    res.setHeader("Content-Type", "text/html"); // Tell browser the response is HTML
    res.write("<h1>Pushpendu Dey</h1>");
    res.end("Hello World! This is my first Node.js application.");
})

server.listen(4800)


