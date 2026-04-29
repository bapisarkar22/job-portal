import nodemailer from "nodemailer";

export const sendEmail = async (email, code) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: "Job Portal <no-reply@jobportal.com>",
    to: email,
    subject: "Verify your email",
    html: `<h3>Your verification code is</h3>
           <h1>${code}</h1>
           <p>Valid for 10 minutes</p>`,
  });
};
