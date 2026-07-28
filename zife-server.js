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
app.delete('/student/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({ error: "Student record does not exist"});
    }
    students.splice(studentIndex, 1);
    res.status(200).json({ message: "Deleted successfully" });
});


// Add middleware to handle server errors
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Server error"});
});
 

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})