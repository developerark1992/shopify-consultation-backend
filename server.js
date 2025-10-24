import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ POST endpoint for the proxy
app.post("/send-consultation", upload.single("prescription"), async (req, res) => {
  const data = req.body;
  const file = req.file;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "tech@websitydigital.com", // your email
        pass: "udjs pspq wjbs vxmf"        // Gmail App Password
      },
    });

    const mailOptions = {
      from: "tech@websitydigital.com",
      to: "tech@websitydigital.com",
      subject: `New Consultation Request from ${data.full_name}`,
      text: `
Full name: ${data.full_name}
Date of Birth / Age: ${data.dob}
Gender: ${data.gender}
Email: ${data.email}
Phone: ${data.phone}
Address: ${data.address}

Concern / Symptoms:
${data.concern}

Preferred consultation date: ${data.consultation_date}
Preferred consultation time: ${data.consultation_time}
Preferred contact time: ${data.preferred_contact}

GP / Doctor details: ${data.doctor}
      `,
      attachments: file ? [{
        filename: file.originalname,
        content: file.buffer
      }] : []
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Consultation form received and email sent!" });
  } catch (err) {
    console.error("Email send error:", err);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
});

// ✅ For testing in browser
app.get("/", (req, res) => res.send("Elan Form Handler backend is live 🚀"));

app.listen(3000, () => console.log("Server running on port 3000"));
