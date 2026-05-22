import express from 'express'

export const studentRouter = express.Router()


studentRouter.get('/', (req, res) => {
    res.json({
        message: "Student API is working successfully"
    })
})