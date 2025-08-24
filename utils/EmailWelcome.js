const transporter = require("../Db Config/EmailConnect");
const dotenv = require("dotenv");
dotenv.config();

const sendEmail = async (email, name, token) => {
  try {
    const sendMessage = await transporter.sendMail({
      to: email,
      from: process.env.GOOGLE_EMAIL,
      subject: "Welcome To Emmart , We are happy to have you with us",
      replyTo: `${process.env.GOOGLE_EMAIL} <${process.env.GOOGLE_EMAIL}>`,
      html: `
  <div style="font-family: Arial, sans-serif; padding: 20px; background: #f9f9f9;">
    <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
      <div style="background: #829383ff; padding: 20px; text-align: center; color: white;">
        <h1>Welcome to Emmart, ${name}! 🎉</h1>
      </div>
      <div style="padding: 20px; color: #333; line-height: 1.6;">
        <p>Hi <strong>${name}</strong>,</p>
        <p>We’re excited to have you onboard! 🎊</p>
        <p>At <b>Emmart</b>, you’ll discover amazing meals, exclusive offers, and deals tailored just for you.</p>
        
        <h3>✨ Here’s what you can do next:</h3>
        <ul>
          <li>🍴 Browse delicious meals & cuisines</li>
          <li>🛒 Add your favorites to your cart</li>
          <li>🚀 Checkout easily and enjoy fast delivery</li>
        </ul>
        <p style="margin-top: 20px;">Click below to start exploring:</p>
        <div style="text-align: center; margin: 30px 0;">
        </div>
        <a href=http://localhost:3000/verify/${token}>Click this link to verify your Email</a>
        <p>If you have any questions, just hit reply — we’re always happy to help.</p>
        <p style="margin-top: 30px;">Cheers, <br> The Emmart Team 🍽️</p>
      </div>
      <div style="background: #302a2aff; padding: 15px; text-align: center; font-size: 12px; color: white;">
        © ${new Date()
          .getFullYear()
          .toString()} Emmart Platform. All rights reserved.
      </div>
    </div>
  </div>
`,
    });
    if (sendMessage) {
      console.log(`Email Sent to ${email}`);
      return sendMessage;
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = sendEmail;
