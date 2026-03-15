import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const sendOTP = async (email, otp) => {
    try {
        await transporter.sendMail({
            from: `"Vignan University Portal" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Your OTP for Vignan Portal Registration",
            html: `
        <h2>Vignan University Student Portal</h2>
        <p>Your OTP for account activation is:</p>
        <h1 style="color: #2563eb; letter-spacing: 8px;">${otp}</h1>
        <p>This OTP is valid for <strong>10 minutes</strong>.</p>
      `,
        });
        console.log("OTP email sent to", email);
    } catch (err) {
        console.error("Mailer error:", err.message);
        throw err;
    }
};