import express from 'express'
import { students } from '../data/data.js'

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

studentRouter.delete('/:id', (req, res) => {

    const studentId = Number(req.params.id)

    const studentIndex = students.findIndex(
        student => student.id === studentId
    )

    if (studentIndex === -1) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    students.splice(studentIndex, 1)

    res.json({
        message: "Student deleted successfully"
    })

})

studentRouter.put('/:id', (req, res) => {

    const studentId = Number(req.params.id)

    const updatedData = req.body

    const foundStudent = students.find(
        student => student.id === studentId
    )

    if (!foundStudent) {
        return res.status(404).json({
            message: "Student not found"
        })
    }

    if (!updatedData.name || !updatedData.age || !updatedData.course) {
        return res.status(400).json({
            message: "All fields are required"
        })
    }

    foundStudent.name = updatedData.name
    foundStudent.age = updatedData.age
    foundStudent.course = updatedData.course

    res.json({
        message: "Student updated successfully",
        student: foundStudent
    })

})