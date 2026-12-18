import express from 'express'; // EJS IMPORT 
import bodyParser from 'body-parser'; // BODY PARSER IMPORT

const app = express();
const PORT = 3000;
import db from './db.js';


// const personRoutes = require('./routes/personRoutes.js')
import personRoutes from './routes/personRoutes.js';



// EJS Configuration
app.set('view engine', 'ejs');


app.use (bodyParser.json());
app.use(express.urlencoded({ extended: true }));


// Static CSS and JS files
app.use(express.static('public'));



app.get("/", (req, res) => {
    res.send("<h1>Welcome to my Express server!</h1>");
});


// app.post("/api/person", async (req, res) => {
//     const data = req.body;
//     const newPerson = new personModel(data);
//     // newPerson.name = data.name;
//     // newPerson.age = data.age;
//     // newPerson.work = data.work;
//     // newPerson.mobile = data.mobile;
//     // newPerson.email = data.email;
//     // newPerson.address = data.address;
//     // newPerson.salary = data.salary;

//     try {
//         await newPerson.save();
//         res.status(201).json(newPerson);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });


// // GET all persons
// app.get("/api/person_data", async (req, res) => {
//     try {
//         const persons = await personModel.find();
//         res.status(200).json(persons);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });



// // parametarized_get method 
// app.get('/person/:works', async (req, res) => {
// try {
//     console.log(req.params)
//     const workType = req.params.work; // Extract the work type from the URL parameter

//     // Assuming you already have a Person model and MongoDB connection set up

//     const persons = await personModel.find({ works: workType });
//     // Send the list of persons with the specified work type as a JSON response
//     res.json(persons);

// } catch (error) {
//     console.error('Error fetching persons:', error);
//     res.status(500).json({ error: 'Internal server error' });
// }
// });



app.use('/person',personRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});