import dotenv from "dotenv";

// Initiate dot environment config setup
dotenv.configDotenv();

export const ENV = {
    CLIENT_URL: process.env.CLIENT_URL,
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || 'development',

    MONGO_DB_URL: process.env.MONGO_DB_URL,

    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
    REFRESH_TOKEN_DAYS: process.env.REFRESH_TOKEN_DAYS,

}