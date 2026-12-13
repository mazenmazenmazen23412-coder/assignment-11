import dotenv from "dotenv";
import { resolve } from "node:path";
export const NODE_ENV = process.env.NODE_ENV || "development"
const EnvPath = {
    development: "dev.env",
    producation: "prod.env"
}
dotenv.config({
    path: resolve(`./config/${EnvPath[NODE_ENV]}`)
})
export const PORT = process.env.PORT || 5000
export const DB_URL = process.env.URL_MON
export const SEC_KEY =process.env.SECRET_KEY
export const SEC_REF_KEY = process.env.SECRET_REFRESH_KEY
export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;