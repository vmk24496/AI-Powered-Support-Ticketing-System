import express from "express";
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from "cookie-parser";

import { errorHandler } from "./src/middleware/errorHandler.middleware.js";
import { routeNotFound } from "./src/middleware/routeNotFound.middleware.js";
import { ENV } from "./src/config/env.config.js";
import authRoutes from "./src/features/auth/auth.routes.js";


// Initiate Express application
const app = express();

// Applies all default security headers to every route
app.use(helmet());
app.use(cors({
    origin: ENV.CLIENT_URL,
    credentials: true
}));
app.use(express.json({limit: '1mb'}));
app.use(cookieParser());

if (ENV.NODE_ENV !== 'production') {
    app.use(morgan('development')); //logs the methods and api path
}


// Initiate Application Routes
app.use('/api/auth', authRoutes);

// Initiate Error Handling
app.use(routeNotFound)
app.use(errorHandler);

 
export default app;
