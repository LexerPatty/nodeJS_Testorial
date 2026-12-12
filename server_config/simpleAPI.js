
const http = require("http");

// User Data
const userData = [
    {
        name: "Anil",
        age: 30,
        email: "anil@test.com"
    },
    {
        name: "Sam",
        age: 20,
        email: "sam@test.com"
    },
    {
        name: "Peter",
        age: 30,
        email: "peter@test.com"
    }
];

// Create HTTP Server
http.createServer((req, resp) => {

    // Set response content type to JSON
    resp.setHeader("Content-Type", "application/json");

    // Convert JavaScript object/array into JSON string
    resp.write(JSON.stringify(userData));

    // End the response
    resp.end();

}).listen(6100);

console.log("Server running at http://localhost:6100");
