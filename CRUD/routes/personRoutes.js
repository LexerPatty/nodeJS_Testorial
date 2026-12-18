import express from 'express';
const router = express.Router();


import personModel from '../models/person.js';


router.get('/dashboard', async (req, res) => {
    try {
        const persons = await personModel.find();
        res.render('crud', { persons });
    } catch (error) {
        res.status(500).send(error.message);
    }
});


router.post("/post_person", async (req, res) => {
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


// GET all persons
router.get("/", async (req, res) => {
    try {
        const persons = await personModel.find();
        res.status(200).json(persons);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



// parametarized_get method 
router.get('/:works', async (req, res) => {
try {
    console.log(req.params)
    const workType = req.params.work; // Extract the work type from the URL parameter

    // Assuming you already have a Person model and MongoDB connection set up

    const persons = await personModel.find({ works: workType });
    // Send the list of persons with the specified work type as a JSON response
    res.json(persons);

} catch (error) {
    console.error('Error fetching persons:', error);
    res.status(500).json({ error: 'Internal server error' });
}
});





router.put('/:id', async (req, res) => {
    try {
    const personId = req.params.id; // Extract the person's ID from the URL parameter
    console.log(personId)

    const updatedPersonData = req.body; // Updated data for the person
    // Assuming you have a Person model
    const updatedPerson = await personModel.findByIdAndUpdate(personId, updatedPersonData, {
        new: true, // Return the updated document
        runValidators: true, // Run Mongoose validation
    });
    if (!updatedPerson) {
        return res.status(404).json({ error: 'Person not found'});
    }
    // Send the updated person data as a JSON response
    res.json(updatedPerson);
    console.log(updatedPerson)
} catch (error) {
        console.error('Error updating person:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});



// delete method 

router.delete('/:id' , async(req, res)=>{
    try {
        const personId = req.params.id; // Extract the person's ID from the URL parameter

        // Assuming you have a Person model
        const deletedPerson = await personModel.findByIdAndDelete(personId);

        if (!deletedPerson) {
            return res.status(404).json({ error: 'Person not found' });
        }

        // Send a success message as a JSON response
        res.json({ message: 'Person deleted successfully' })


    }catch (error) {
        console.error('Error deleting person:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});






export default router;