import 'dotenv/config'
import express from 'express'
import sequelize from './src/config/database'

const app = express()
const PORT = process.env.PORT || 3000

const startServer = async (): Promise<void> => {
    try {
        await sequelize.authenticate()
        await sequelize.sync({ alter: true })

        console.log("mysql connected")

        app.listen(PORT, () => {
            console.log(`App running in server http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error("unable to connected database", error)
        process.exit(1)
    }
}

startServer()