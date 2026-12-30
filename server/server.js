
require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

const Contact = require("./models/Contact");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("MongoDB connected successfully!"))
    .catch((error) => {
      console.error("MongoDB connection failed:", error.message);
    });
} else {
  console.warn("MONGODB_URI is not configured; contacts will not be persisted.");
}

// Middleware must come after app is initialized
app.use(cors());

app.use(express.json());

// Your first route
app.get("/", (req, res) => {
  res.send("My portfolio backend is running!");
});

// Projects API
app.get("/api/projects", (req, res) => {
  const projects = [
    {
      id: 1,
      title: "Personal Portfolio",
      description: "My portfolio built with React.",
      technologies: ["React", "CSS", "JavaScript"],
    },
    {
      id: 2,
      title: "Java Practice Projects",
      description: "Projects built while learning Java and OOP.",
      technologies: ["Java", "OOP"],
    },
  ];

  res.json(projects);
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide your name, email, subject, and message.",
      });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (
      trimmedName.length > 100 ||
      trimmedEmail.length > 254 ||
      trimmedSubject.length > 200 ||
      trimmedMessage.length > 5000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const { SMTP_USER, SMTP_PASS } = process.env;
    if (!SMTP_USER || !SMTP_PASS) {
      console.error(
        "Contact email delivery is unavailable: SMTP credentials are missing.",
      );
      return res.status(503).json({
        success: false,
        message:
          "Email delivery is not configured. Please email samyamrimal@gmail.com directly.",
      });
    }

    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: smtpPort,
      secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${SMTP_USER}>`,
      to: process.env.MAIL_TO || "samyamrimal@gmail.com",
      replyTo: trimmedEmail,
      subject: `Portfolio contact: ${trimmedSubject}`,
      text: [
        `Name: ${trimmedName}`,
        `Email: ${trimmedEmail}`,
        `Subject: ${trimmedSubject}`,
        "",
        trimmedMessage,
      ].join("\n"),
    });

    if (mongoose.connection.readyState === 1) {
      try {
        await Contact.create({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        });
      } catch (error) {
        console.error(
          "Message was emailed but could not be saved to MongoDB:",
          error.message,
        );
      }
    } else {
      console.warn(
        "Message was emailed but not persisted because MongoDB is unavailable.",
      );
    }

    return res.status(201).json({
      success: true,
      message: "Your message was sent successfully!",
    });
  } catch (error) {
    console.error("Contact email delivery failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send your message. Please try again later.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
