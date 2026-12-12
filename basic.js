// let vs var vs const 

// CHECKING THE IMPORT FUNCTIONALITY
const data = require('./data.js');
console.log(data);



console.log("My First Node.js Application");

let name = "Pushpendu";
var age = 25;


if (age > 21) {
    console.log("User is an adult and he can vote.");
}else{
    console.log("User is not an adult and he cannot vote.");
}

console.log("Name:", name);
console.log("Age:", age);




// USING FUNCTIONS
function greetUser(userName) {
    console.log("Hello, " + userName + "!");
}

greetUser("Alice");



// UISNG LOOPS
for (var i = 1; i <= 5; i++) {
    console.log("Iteration:", i);
}



// USING ARRAYS 
console.log("Using Arrays:");
var users = ["Alice", "Bob", "Charlie"];
for (var i = 0; i < users.length; i++) {
    console.log("User:", users[i]);
}


// UISNG OBJECTS
var details={
    name:"Pushpendu",
    age:25,
    city:"Bangalore"
}
console.log("Using Objects:");
console.log("Name:", details.name);
console.log("Age:", details.age);
console.log("City:", details.city);