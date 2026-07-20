require('dotenv').config();

const express = require('express');
const app = express()
const port = process.env.PORT || 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory student records Database
let students = [{
  "id": 1,
  "firstname": "John",
  "lastname": "Doe",
  "email": "johndoe@gmail.com",
  "major": "Computer Science",
  "enrollmentyear": 2020,
  "gpa": 3.5
  
}];


// Middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

// Landing page route
app.get('/', (req, res) => {
  res.send('Student Record API');
});

// Get all students records


// Add a new student record


// Update an existing student record - using PATCH method


// Delete a student record


// Add middleware to handle server errors


// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})