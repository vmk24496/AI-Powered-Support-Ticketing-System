import mongoose from "mongoose";

import { ENV } from "./env.config.js";

export const mongodb_server = async () => {
    try {
        const connect_DB = await mongoose.connect(ENV.MONGO_DB_URL);
        console.log(`Success: Mongo DB connected on PORT://${connect_DB.connection.host}:${connect_DB.connection.port} `);

    } catch (error) {
        console.log(`Error: Mongo DB connection failed: ${error.message}`);
        process.exit(1);
    }
}