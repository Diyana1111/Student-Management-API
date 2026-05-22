import express from 'express'
import {studentRouter} from './Routes/studentRoutes.js'

const PORT = 5000

const app = express()

app.use(express.json())

app.use('/api', studentRouter)

app.use((req, res) => {
    res.status(404).json({message: "Endpoint not found. Please check the API documentation."})
})

app.listen(PORT, () => console.log(`server connected on port ${PORT}`))