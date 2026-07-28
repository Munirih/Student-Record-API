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
app.get('/students', (req, res) => {
  res.json(students);
});

// Add a new student record - Munirih
app.post('/students/add_student', (req, res) => {
  const { firstname, lastname, email, major, enrollmentyear, gpa } = req.body;
  if (!firstname || !lastname || !email || !major || !enrollmentyear || !gpa);
    return res.status(400).json({ error: 'firstname, lastname, email, major, enrollmentyear and gpa are required' });

  const newStudent = { id: students.length + 1, firstname, lastname, email, major, enrollmentyear, gpa };
  students.push(newStudent);
  res.send(201).json(newStudent);

});

// Update an existing student record - using PATCH method
app.patch('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }

    const {  firstname, lastname, email, major, enrollmentyear, gpa } = req.body;

    if (firstname) student.firstname = firstname;
    if (lastname) student.lastname = lastname;
    if (email) student.email = email;
    if (major) student.major = major;
    if (enrollmentyear) student.enrollmentyear = enrollmentyear;
    if (gpa) student.gpa = gpa;
    

    res.json({
        message: 'Student updated successfully',
        student
    });
});


// Delete a student record


// Add middleware to handle server errors


// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})