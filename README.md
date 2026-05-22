# Student-Management-API

Full Stack Internship Project 2 at DecodeLabs - A Node.js and Express.js backend API focused on routing, request handling, validation and RESTful architecture.

---

## 📌 Project Overview

This project is a simple Student Management REST API developed during the DecodeLabs Full Stack Development Internship Program.

The API performs CRUD operations for student management using Node.js and Express.js without a database.

---

## 🚀 Features

- Get all students
- Get student by ID
- Add new student
- Update existing student
- Delete student
- Input validation
- Error handling
- RESTful API structure

---

## 🛠 Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- Postman

---

## 📂 Project Structure

```bash
Student-Management-API/
│
├── data/
│   └── data.js
│
├── Routes/
│   └── studentRoutes.js
│
├── server.js
├── package.json
└── README.md
```

---

## ▶️ How to Run the Project

1. Clone the repository
2. Open the project in VS Code
3. Install dependencies
4. Start the server
5. Test APIs using Postman

---

## 🌐 Base URL

```bash
http://localhost:5000/api
```

---

## 📌 API Endpoints

| Method | Endpoint | Description       |
| ------ | -------- | ----------------- |
| GET    | /api     | Get all students  |
| GET    | /api/:id | Get student by ID |
| POST   | /api     | Add new student   |
| PUT    | /api/:id | Update student    |
| DELETE | /api/:id | Delete student    |

---

## 📥 Sample Student Object

```json
{
  "id": 1,
  "name": "John",
  "age": 20,
  "course": "Full Stack Development"
}
```

---

## ✅ Status Codes Used

- 200 → Success
- 201 → Created Successfully
- 400 → Bad Request
- 404 → Resource Not Found

---

## 👩‍💻 Author

Diyana Jayasekara

---

## 📚 Internship Program

DecodeLabs Industrial Training Kit 2026  
Full Stack Development Internship Program
