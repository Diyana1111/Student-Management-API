import express from 'express'
import { students } from './data/data.js'

export const studentRouter = express.Router()

studentRouter.get('/', (req, res) => {
    res.json(students)
})

studentRouter.get('/:id', (req, res) => {

    const studentId = Number(req.params.id)

    const foundStudent = students.find(
        student => student.id === studentId
    )

    if (!foundStudent) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    res.json(foundStudent)

})

studentRouter.post('/', (req, res) => {

    const newStudent = req.body

    if (!newStudent.name || !newStudent.age || !newStudent.course) {
        return res.status(400).json({
            message: "All fields are required"
        })
    }

    students.push(newStudent)

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    })

})