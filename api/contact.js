import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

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

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Contact email delivery is unavailable: SMTP credentials are missing.");
    return res.status(503).json({
      success: false,
      message:
        "Email delivery is not configured. Please email samyamrimal@gmail.com directly.",
    });
  }

  try {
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
}
