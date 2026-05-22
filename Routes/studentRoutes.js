import express from 'express'
import { students } from '.data/data.js'

export const studentRouter = express.Router()


studentRouter.get('/', (req, res) => {
    res.json(students)
})