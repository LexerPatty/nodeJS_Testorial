// function middleware(req, res, next) {
//   // Do something with req or res
//   next(); // Pass control to the next middleware or route
// }


import express from "express";
import path from "path";
const PORT = 3000;
const app = express();


app.use(express.urlencoded({ extended: false }));  // This allows Express to read data from the form (like email & password).
app.use(express.static('public'))


app.get("/", (req, resp) => {
    const filePath= path.resolve("view/home.html");
    resp.sendFile(filePath);
});


app.get("/login",  (req, resp) => {
    resp.send(`
        <form action ="/submit" method="POST">
            <input type="text" name="username" placeholder="Username" />
            <input type="password" name="password" placeholder="Password" />
            <button type="submit">Login</button>
        </form>
        `);
});

app.post("/submit", (req, resp) => {
    console.log("User Login Details are :", req.body);
    resp.send("Submit Page");
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});