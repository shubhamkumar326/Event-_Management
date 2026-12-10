import {asyncHandler} from "../utils/asyncHandler.js";
import {User} from "../models/user.model.js";
import {sendEmail} from "../utils/email.js";
import otp from "../models/Otp.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const registerUser = asyncHandler(async(req,res)=>{
const {username,email,password} = req.body;

let userExists = await User.findOne({email});
if(userExists){
    throw ApiError(400,"user already exists");
}

const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password,salt);

try{
    const user = await User.create({username,email,password:hashedPassword
    });

    const otp = Math.floor(100000 + Math.random() * 900000);
    user.otp = otp;
    await otp.create({
        email: user.email,
        otp: otp,
        action: "account_verification"
    });
    await sendEmail(email, otp, "acc_verification");
    
    res.status(201).json({
        success:true,
        message:"user registered successfully",
        data:user
    });


}catch(error){
    res.status(500).json({
        success:false,
        message:"error registering user",
    });
}
})

const loginUser = asyncHandler(async(req,res)=>{

})

export {
    registerUser,
     loginUser,

}