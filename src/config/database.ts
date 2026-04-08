import "dotenv/config"
import { Sequelize } from "sequelize";

const DB_NAME = process.env.DB_NAME
const DB_USER = process.env.DB_USER
const DB_PASS = process.env.DB_PASS ?? ""
const DB_HOST = process.env.DB_HOST

if (!DB_NAME || !DB_USER || !DB_PASS === undefined || !DB_HOST) {
    throw new Error("Database envireoment variable notfound")
}

const sequalize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    dialect: 'mysql',
    logging: false
}
    
)

export default sequalize;