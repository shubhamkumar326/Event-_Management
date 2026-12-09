/*
import dotenv from "dotenv";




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
*/



import dotenv from "dotenv";
import connectDB from "./DB/user.db.js";

dotenv.config({
    path: "./.env"
});

connectDB();
