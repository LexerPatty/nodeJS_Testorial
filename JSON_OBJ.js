// JSON to JavaScript Object

const jsonString = '{"name": "Pushpendu", "age": 25, "city": "New York"}';

// Parse the JSON string into a JavaScript object
const jsonObject = JSON.parse(jsonString);
console.log("Parsed JSON Object:", jsonObject);

// Accessing properties of the parsed object
console.log("Name:", jsonObject.name);
console.log("Age:", jsonObject.age);
console.log("City:", jsonObject.city);


// JavaScript Object to JSON

const jsObject = {
  name: "Alice",
  age: 30,
  city: "Los Angeles"
};

// Convert the JavaScript object into a JSON string
const jsonStringified = JSON.stringify(jsObject);
console.log("Stringified JSON:", jsonStringified);