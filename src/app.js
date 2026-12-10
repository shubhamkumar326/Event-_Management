import express from "express";
import cors from "cors";


const app = express();

app.use(cors({   
     origin:process.env.CORS_ORIGIN,
}));


//routes

import userRoutes from "./router/user.router.js";
app.use("/api/v1/users", userRoutes);



export default app;
