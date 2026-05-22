import express from 'express'

const PORT = 5000

const app = express()

app.use((req, res) => {
    res.status(404).json({message: "Endpoint not found. Please check the API documentation."})
})

app.listen(PORT, () => console.log(`server connected on port ${PORT}`))