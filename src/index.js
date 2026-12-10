import dotenv from "dotenv";
import connectDB from "./DB/user.db.js";
import app from "./app.js";

dotenv.config({
    path: "./.env"
});

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`server is running on port ${process.env.PORT || 8000}`);
    });
})
.catch((error)=>{
    console.log("error", error);
})
