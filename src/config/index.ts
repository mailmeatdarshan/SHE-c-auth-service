import { config } from "dotenv"
import path from "path"

config({
    path: path.join(import.meta.dirname, `../../.env.${process.env.NODE_ENV}`),
    quiet: true,
})

// config({ quiet: true })

const {
    PORT,
    NODE_ENV,
    DB_NAME,
    DB_HOST,
    DB_PORT,
    DB_USERNAME,
    DB_PASSWORD,
    DB_SSL,
    REFRESH_TOKEN_SECRET,
    JWKS_URI,
    PRIVATE_KEY,
    FRONTEND_CLIENT_UI,
    FRONTEND_ADMIN_UI,
    MAIN_DOMAIN,
} = process.env

export const Config = {
    PORT,
    NODE_ENV,
    DB_NAME,
    DB_HOST,
    DB_PORT,
    DB_USERNAME,
    DB_PASSWORD,
    DB_SSL,
    REFRESH_TOKEN_SECRET,
    JWKS_URI,
    PRIVATE_KEY,
    FRONTEND_CLIENT_UI,
    FRONTEND_ADMIN_UI,
    MAIN_DOMAIN,
}
