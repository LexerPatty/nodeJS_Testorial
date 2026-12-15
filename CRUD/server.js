import express from 'express'; // EJS IMPORT 
import bodyParser from 'body-parser'; // BODY PARSER IMPORT

const app = express();
const PORT = 3000;
import db from './db.js';
import personModel from './models/person.js';


app.use (bodyParser.json());



app.get("/", (req, res) => {
    res.send("<h1>Welcome to my Express server!</h1>");
});


app.post("/api/person", async (req, res) => {
    const data = req.body;
    const newPerson = new personModel(data);
    // newPerson.name = data.name;
    // newPerson.age = data.age;
    // newPerson.work = data.work;
    // newPerson.mobile = data.mobile;
    // newPerson.email = data.email;
    // newPerson.address = data.address;
    // newPerson.salary = data.salary;

    try {
        await newPerson.save();
        res.status(201).json(newPerson);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});