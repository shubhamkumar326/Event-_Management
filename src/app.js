import express from "express";
import cors from "cors";


const app = express();

app.use(cors({   
     origin:process.env.CORS_ORIGIN,
}));


//routes

import userRoutes from "./router/user.router.js";
import eventRoutes from "./router/event.route.js";
import bookingRoutes from "./router/booking.js";
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/bookings", bookingRoutes);






export default app;
