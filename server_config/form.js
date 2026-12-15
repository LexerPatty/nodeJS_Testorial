// const http = require('http');

// http.createServer((req, res) => {
//     res.writeHead(200, {
//       "Content-Type": "text/html",
//     });
//     console.log(req.url);

//     if (req.url == "/") {
//         res.write(`
//         <form action="/submit" method="POST">
//         <input type="text"  placeholder="Enter username" name="name" />
//         <input type="text"  placeholder="Enter email" name="email" />
//         <button>Submit</button>
//         </form>
//         `);
//     }else if (req.url == "/submit" ) {
//         res.write("<h1>Form submitted successfully!</h1>");
//     }
    
//     res.end()

// }).listen(4800);




const http = require('http');
const fs = require('fs');
const path = require('path');

const querystring = require('querystring');

http.createServer((req, resp) => {

    if (req.url == '/' && req.method == 'GET') {

        const filePath = path.join(__dirname, '../html/form.html');

        fs.readFile(filePath, 'utf-8', (error, data) => {

            if (error) {
                console.log(error);

                resp.writeHead(500, {
                    "content-type": "text/plain"
                });

                resp.end('Internal Server Error');
                return;
            }

            resp.writeHead(200, {
                "content-type": "text/html"
            });

            resp.end(data);

        });

    }

    else if (req.url == '/submit' && req.method == 'POST') {

        let dataBody = [];

        req.on('data', (chunk) => {
            dataBody.push(chunk);
        });

        req.on('end', () => {

            let formData = Buffer.concat(dataBody).toString();

            console.log('Form Data:', formData);

            let readableData = querystring.parse(formData);

            console.log('Readable Form Data:', readableData);

            resp.writeHead(200, {
                "content-type": "text/html"
            });

            resp.end('<h1>Data Submitted Successfully!</h1>');

        });

    }

    else {

        resp.writeHead(404, {
            "content-type": "text/plain"
        });

        resp.end('Page Not Found');

    }

}).listen(4800, () => {
    console.log('Server running on port 4800');
});
