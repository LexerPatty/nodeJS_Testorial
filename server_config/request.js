const http = require('http');

http.createServer((req, res) => {
    console.log(req);

     if (req.url == "/") {
      res.write("<h1>Home page</h1>");
    } else if (req.url == "/login") {
      res.write("<h1>Login page</h1>");
    } else {
      res.write("<h1>Other page</h1>");
    }
    // console.log(req.url);
    // console.log (req.method);
    //console.log(req.headers);


    res.write("<h1>Pushpendu Dey</h1>");
    res.end("Its End ");
}).listen(4800);