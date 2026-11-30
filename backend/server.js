const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const signupRoute = require("./routes/signup");
const loginRoute = require("./routes/login");
const registrationRoutes = require("./routes/registrations"); // server.js needs to identify all these routes
 
const app = express();
 
// Middleware: allow frontend requests and parse JSON bodies. middle ware sits at the boundary of the server and all requests must go through it.
// any requests to the server must access these routes first
app.use(cors());
app.use(express.json());
 
// Register the signup route
app.use("/signup", signupRoute); // any request that wants to use this route must call signup.route
app.use("/login", loginRoute);
app.use("/registrations", registrationRoutes); // any request that wants to use this route must pass through registrationRoutes.

 const client = new MongoClient("mongodb://127.0.0.1:27017");
 
async function start() {
  await client.connect();

    const db = client.db("class_demo");
    app.locals.db = db;
    app.locals.users = db.collection("users");
  app.locals.users = client.db("class_demo").collection("users"); // 
 
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}
 
start().catch(console.error);

