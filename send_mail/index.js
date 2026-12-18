import express from 'express'
const app = express ();
const PORT = 3560

import dotenv from 'dotenv';
dotenv.config();

import nodemailer from 'nodemailer'


const transporter =  nodemailer.createTransport({
    service : "gmail",
    auth :{
        user : process.env.user,
        pass : process.env.password 
    }
})

console.log("EMAIL_USER:", process.env.user);
console.log("EMAIL_PASSWORD loaded:", !!process.env.password);

app.use(express.static('public'));
app.set ('view engine', 'ejs') //

app.use (express.urlencoded({extended:false}))

app.get("/mail" , (req,res)=> {
    res.render("mail")
})




app.post("/submit-email", (req, res) => {

    console.log(req.body);

    const mailoptions = {
        from: process.env.user,
        to: req.body.receiver,
        subject: req.body.subject,
        text: req.body.mail
    };

    transporter.sendMail(mailoptions, (error, info) => {

        if (error) {

            console.log("Email Error:", error.message);
            return res.status(500).send("Email Operation failed!");

        } else {

            console.log("Email Info:", info.response);
            return res.status(200).send("Email Sent Successfully!");

        }

    });

});





app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});