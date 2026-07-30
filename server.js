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

// Get all students records - Mercy
app.get('/students', (req, res) => {
  res.json(students);
});


// Add a new student record - Munirih
app.post('/students/add_student', (req, res) => {
    const { firstname, lastname, email, major, enrollmentyear, gpa } = req.body;
    if (!firstname || !lastname || !email || !major || !enrollmentyear || !gpa) {
        return res.status(400).json({ error: 'first name, last name, email, major, enrollment year, and gpa are required' });
    }
    const newStudent = { id: students.length + 1, firstname, lastname, email, major, enrollmentyear, gpa };
    students.push(newStudent);
    res.status(201).json({ message: 'Student created successfully', newStudent });
});



// Update an existing student record - using PATCH method - Mercy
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

// Get a student by ID - Munirih
app.get('/students/:id', (req, res) => {
    const id = req.params.id;
    const student = students.find(s => s.id === parseInt(id));
    if (!student) {
        return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
});

// Delete a student record - Chikamso
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(student => student.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({ error: "Student record does not exist"});
    }
    students.splice(studentIndex, 1);
    res.status(200).json({ message: "Deleted successfully" });
});


// Add middleware to handle server errors - Chikamso
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Server error"});
});

// 404 handler for undefined routes - Munirih
app.use((req, res) => {
  res.status(404).send("Page not found :(");
});


// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})