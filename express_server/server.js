// const express = require("express");  // VANILA JAVASCRIPT IMPORT 
  // "type": "commonjs",

import express from 'express'; // EJS IMPORT 
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Welcome to my Express server!</h1>");
});


app.get("/about", (req, resp) => {
  resp.send("<h1>This is about page</h1>");
});

app.get("/contact", (req, resp) => {
  resp.send("<h1>This is contact page</h1>");
});

app.get('/idli', (req, resp) => {
    var customized_idli={
        name :'rava idli',
        size : '10 mm diameter',
        is_sambar:true,
        is_chutney:false
    }
    resp.send(customized_idli);
})


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});