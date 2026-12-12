import express from "express";
import cors from 'cors';

import { errorHandler } from "./src/middleware/errorHandler.middleware.js";
import { routeNotFound } from "./src/middleware/routeNotFound.middleware.js";


// Initiate Express application
const app = express();


// Initiate Plugins Middleware
app.use(cors());
app.use(express.json());


// Initiate Application Routes


// Initiate Error Handling
app.use(routeNotFound)
app.use(errorHandler);


export default app;
