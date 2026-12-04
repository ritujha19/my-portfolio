/* eslint-disable no-undef */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});

app.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!process.env.RESEND_API_KEY || !process.env.EMAIL) {
      console.error("Contact email configuration is incomplete.");
      return res.status(503).json({
        success: false,
        message: "Contact email is not configured.",
      });
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide your name, email, subject, and message.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !cleanName ||
      !emailPattern.test(cleanEmail) ||
      !cleanSubject ||
      !cleanMessage ||
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanSubject.length > 200 ||
      cleanMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "Please check your details and keep the message under 5000 characters.",
      });
    }

    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: process.env.EMAIL,
      replyTo: cleanEmail,
      subject: `Portfolio Contact: ${cleanSubject.replace(/[\r\n]/g, " ")}`,
      text: `
        New Portfolio Contact Form Submission

        Name: ${cleanName}
        Email: ${cleanEmail}

        Message:
        ${cleanMessage}
        `,
    });

    if (result.error) {
      console.error("Resend rejected contact email:", result.error.message);
      return res.status(400).json({
        success: false,
        message: "The email service could not send your message. Please try again later.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Failed to send contact email:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send email",
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
