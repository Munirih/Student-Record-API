# Building a Student Records REST API with Node.js and Express

## Overview

This project demonstrates how to build a simple REST API using Node.js and Express. The API manages an in-memory list of students and supports CRUD operations.

Features include:

- Create students
- Retrieve all students
- Retrieve a student by ID
- Update student records
- Delete student records
- Environment variable support using dotenv
- Error handling middleware
  

## Prerequisites
Before getting started, ensure you have the following installed:

- Visual Studio Code
- Node.js 
- GitHub
- npm (Node Package Manager) is included with Node.js

## Step 1: Initialize a New Node.js Project
Create a new project folder, navigate into it, and run:

```bash
npm init -y
```

This command creates a package.json file that stores your project's configuration and dependencies.

## Step 2: Install Express

Install Express by running: 

```bash
npm install express
```

## Step 3: Create a server

Create a file named  `server.js`

Add the following code:

```js
const express = require('express');
const app = express()

// Sample student data (temporary in-memory database)
let students = [{
  "id": 1,
  "firstname": "John",
  "lastname": "Doe",
  "email": "johndoe@gmail.com",
  "major": "Computer Science",
  "enrollmentyear": 2020,
  "gpa": 3.5
  
}];

app.get('/', (req, res) => {
  res.send('Students Record API!')
})

const port = 3000
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
```


## Step 4: Install nodemon 

```bash
npm install -g nodemon
```

This allows your server to automatically reload when changes are made to `server.js`.

Once the package is installed, update the scripts section of your package.json:
```
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}

```
Run the development server for testing purposes:

`npm run dev`

## Step 5: Install dotenv

The dotenv package allows you to store sensitive information such as API keys, database credentials, and tokens in environment variables instead of hardcoding them into your source code.

Install:

```bash
npm install dotenv
```

At the top of `server.js`, add:

```js 
require("dotenv").config();
```

Create a `.env` file in the project's root directory:

```env
PORT=add_a_port_number
```

Replace:

`const port = 3000;`

With 

`const port = process.env.PORT || 3000;`

## Step 6: Create a .gitignore file 

This prevents sensitive data from being committed to github

add the following in the file:

```
node_modules/
.env
```

## Step 7: Create API endpoints

Enable JSON request parsing by adding the following middleware to server.js:

`app.use(express.json());`


---

| Method | Endpoint | Description | Success Status |
|--------|----------|-------------|----------------|
| GET | `/` | Landing Page | `200 OK` |
| GET | `/students` | Retrieve all student records | `200 OK` |
| GET | `/students/:id` | Retrieve a student record by ID | `200 OK` |
| POST | `/students` | Create a new student record | `201 Created` |
| PATCH | `/students/:id` | Partially update a student record | `200 OK` |
| DELETE | `/students/:id` | Delete a student record | `200 OK` |


## Step 8: Test the endpoints

Install `Thunder Client` extension on VScode or install `Postman` to test the endpoints. For this documentation we will use Postman. 
Ensure your server is running, then create requests to test each endpoint.

### API documentation 
**Base URL**

```
http://localhost:<your-port-number>
```

[Postman collection documentation](https://documenter.getpostman.com/view/51746060/2sBY4SNKUL)


## Step 9: Intialize Git and Push to Github

Save your changes and ensure you have already created a repository on GitHub.

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

Replace <your-repository-url> with the URL of your GitHub repository.

