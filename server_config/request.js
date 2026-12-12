const http = require('http');

http.createServer((req, res) => {
    console.log(req);

    // console.log(req.url);
    // console.log (req.method);
    //console.log(req.headers);

    
    res.write("<h1>Pushpendu Dey</h1>");
    res.end("Its End ");
}).listen(4800);