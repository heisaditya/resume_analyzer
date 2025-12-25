const express = require("express");
const cors = require("cors");
require("dotenv").config();
const axios = require("axios");
const multer = require("multer");
const pdfParse = require("pdf-parse");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer();

// HEALTH
app.get("/health", (req,res)=>res.send("HEALTH OK 🚀"));

app.use((req,res,next)=>{
  console.log("Request hit:", req.method, req.url);
  next();
});

// ---------- INTERVIEW ----------
app.post("/interview", async (req, res) => {
  try {
    console.log("Interview API hit");
    const { role, question, answer } = req.body;

    const result = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-70b-versatile",
        messages: [
          {
            role: "user",
            content: `You are an expert interview mentor.
Role: ${role}
Question: ${question}
Candidate Answer: ${answer}

Give short crisp feedback:
Strengths:
Weaknesses:
Score /10:
Improvement Tips:`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ result: result.data.choices[0].message.content });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Interview AI Failed" });
  }
});


// ---------- RESUME ----------
app.post("/resume", upload.single("resume"), async (req, res) => {
  try {
    console.log("Resume API hit");

    const pdfData = await pdfParse(req.file.buffer);
    const resumeText = pdfData.text;

    const result = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-70b-versatile",
        messages: [
          {
            role: "user",
            content: `Act as an ATS recruiter. Analyze this resume:

${resumeText}

Return ONLY:
ATS Score /100:
Missing sections:
Keyword Match Quality:
Major Problems:
Exact Fix Suggestions:`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ result: result.data.choices[0].message.content });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Resume Analysis Failed" });
  }
});

app.listen(7001, () => console.log("SERVER RUNNING ON PORT 7001"));
