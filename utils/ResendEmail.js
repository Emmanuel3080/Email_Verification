const transporter = require("../Db Config/EmailConnect");
const dotenv = require("dotenv");
dotenv.config();
const resendEmail = async (email, name, token) => {
  try {
    const sendInfo = await transporter.sendMail({
      to: email,
      from: `Emmart Platform <Emmart@customerservices>`,
      replyTo: process.env.GOOGLE_PASS_EMAIL,
      subject: "Email Verfication Link",
      html: `
        <div style="font-family: Arial, sans-serif; line-height:1.6; padding:20px; background-color:#f9f9f9;">
          <div style="max-width:600px; margin:auto; background:#fff; border-radius:8px; padding:20px; box-shadow:0 2px 8px rgba(0,0,0,0.1);">   
            <h2 style="color:#333;">Hello ${name},</h2>
            <p>We noticed you requested another verification link. No worries 👍, here’s your new one.</p>
            <p>Click the button below to verify your email and activate your account:</p>
            <div style="text-align:center; margin:30px 0;">
              <a href=http://localhost:3000/verify/${token} >
                 Verify Email
              </a>
            </div>
            <hr style="margin:20px 0;">
            <p style="font-size:14px; color:#777;">– The Emmart Platform Team</p>
          </div>
        </div>
      `,
    });
    if (sendInfo) {
      console.log("Email resent");
      return sendInfo;
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = resendEmail;
