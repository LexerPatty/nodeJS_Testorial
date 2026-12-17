// function middleware(req, res, next) {
//   // Do something with req or res
//   next(); // Pass control to the next middleware or route
// }


import express from "express";
const PORT = 3000;
const app = express();

function checkRoute(req, resp, next) {
  console.log("user is acessing " + req.url + " Page");
  next();
}


function checkAgeRouteMiddleware(req, resp, next) {
  console.log(req.query);

  if (!req.query.age || req.query.age < 18) {
    resp.send("Yoru are not allowed to use this website");
  } else {
    next();
  }
}


function checkUrl(req, resp, next) {
  console.log("this req url is " + req.url);
  next();
}

// app.use(checkRoute);
// app.use(checkAgeRouteMiddleware);




app.get("/", checkRoute, checkUrl, (req, resp) => {
  resp.send("Home Page");
});

app.get("/users", checkAgeRouteMiddleware, checkRoute, checkUrl, (req, resp) => {
  resp.send("users Page");
});

app.get("/products", checkAgeRouteMiddleware, checkRoute, checkUrl, (req, resp) => {
  resp.send("Products Page");
});



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});