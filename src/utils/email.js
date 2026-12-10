import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (email, otp, type) => {
try{
    const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: type === "acc_verification" ? "Email Verification" : "Password Reset",
    text: `Your OTP is: ${otp}`
}

await transporter.sendMail(mailOptions);
}catch(error){
    console.error("Error sending email:", error);
}};

const bookingEmail = async (email, bookingDetails) => {
try{
    const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Booking Confirmation",
    text: `Your booking is confirmed. Details: ${bookingDetails}`
}

await transporter.sendMail(mailOptions);
console.log("Booking email sent successfully",email);
}catch(error){
    console.error("Error sending booking email:", error);
}};

export { transporter,sendEmail, bookingEmail };