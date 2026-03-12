// Hello Express
// Objective: Create a basic Express server with multiple routes.
// INSTRUCTIONS:
// 1. Initialise a new Node project: npm init -y
// 2. Install Express: npm install express
// 3. Create index.js — require Express and create the app instance
// 4. Add GET / that responds with plain text: 'Welcome to Express!'
// 5. Add GET /about that responds with JSON: { name: 'My API', version: '1.0' }
// 6. Start server on port 3000, log a confirmation message to the console

const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.status(200).send("Welcome to Express!");
});

app.get("/about", (req, res) => {
    res.status(200).json({ name: "My API", version: "1.0" });
});


app.listen(3000,()=>{
    console.log("server is listening on port 3000");
    
})
