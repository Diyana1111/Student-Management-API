import express from 'express'
import { students } from '.data/data.js'

export const studentRouter = express.Router()


studentRouter.get('/', (req, res) => {
    res.json(students)
})

studentRouter.post('/', (req, res) => {

    const newStudent = req.body

    students.push(newStudent)

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    })

})