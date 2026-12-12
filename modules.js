const fs = require('fs');

// WRITE TO A FILE
fs.writeFileSync('demo_modules.txt', 'This is a sample output file created using Node.js fs module.');
console.log('File created successfully: demo_modules.txt');


// READ THE FILE 
fs.readFile('demo_modules.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading the file:', err);
        return;
    }
    console.log('File content:', data);
});


// OS 
const os = require('os');

console.log("Operating System:", os.platform());
console.log("Host Name:", os.hostname());
console.log("Architecture:", os.arch());


// RAM MEMORY
console.log("Free Memory:", os.freemem());
// Convert Bytes to MB
console.log("Free Memory:", (os.freemem() / (1024 * 1024)).toFixed(2), "MB");
// Convert Bytes to GB
console.log("Free Memory:", (os.freemem() / (1024 * 1024 * 1024)).toFixed(2), "GB");


console.log("Total Memory:", os.totalmem());
// Total Memory
console.log("Total Memory:", (os.totalmem() / (1024 * 1024)).toFixed(2), "MB");
console.log("Total Memory:", (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2), "GB");

console.log("CPU Cores:", os.cpus().length);
console.log("CPU Model:", os.cpus()[0].model);
console.log("CPU Speed:", os.cpus()[0].speed, "MHz");
console.log("CPU Architecture:", os.arch());
console.log("OS Release:", os.release());
console.log(os.cpus());
