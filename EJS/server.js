import express from 'express';

const app = express();

app.set('view engine', 'ejs');

// Serve static files
app.use(express.static('public'));

app.get('/menu', (req, res) => {

    const foods = [
        { name: 'Pizza', price: 250 },
        { name: 'Burger', price: 150 },
        { name: 'Pasta', price: 200 },
        { name: 'Sandwich', price: 120 }
    ];

    res.render('menu', { foods });

});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});