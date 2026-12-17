// function middleware(req, res, next) {
//   // Do something with req or res
//   next(); // Pass control to the next middleware or route
// }


import express from "express";
import path from "path";
const PORT = 3000;
const app = express();





app.get("/", (req, resp) => {
    resp.send("Home Page")
});



app.get("/users", (req, resp) => {
    resp.send1("Users Page")
});


app.get("/error", (req, resp, next) => {
  const error = new Error("Something went wrong");
  error.status = 404;
  next(error); // Pass error to middleware
});


function errorHandeling (error , req , resp ,next ){
    resp.status(error.status || 500 ) .send ("Try after some time")

}
app.use(errorHandeling)


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});