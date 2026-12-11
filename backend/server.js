require("dotenv").config();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.GEMINI_API_KEY;
let ai;

async function initializeGemini() {
    const { GoogleGenAI } = await import("@google/genai");

    ai = new GoogleGenAI({
        apiKey: API_KEY
    });
}


const cors = require("cors");
const express = require("express");

const multer = require("multer");
const fs = require("fs");
const { PDFParse } = require("pdf-parse");

const app = express();

initializeGemini();

app.use(express.json());
app.use(cors());

// 1. Multer configuration
const upload = multer({
    dest: "uploads/"
});

// 2. POST route with Multer middleware
app.post("/upload", upload.single("myfile"), (req, res) => {

    console.log(req.file);

    fs.readFile(req.file.path, async (err, data) => {
    if (err) {
    console.log(err);
    return res.status(500).json({
        message: "File reading failed"
    });
}
     const parser = new PDFParse({ data: data });

        const result = await parser.getText();

        console.log(result.text);

        await parser.destroy();
    

    console.log(result.text);
    res.json({
    message: "PDF text extracted successfully",
    text: result.text
});
});

});
app.post("/ask", async (req, res) => {
    const { question, pdfText } = req.body;

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `Answer this question using the PDF content:

PDF: ${pdfText}

Question: ${question}`
    });

    res.json({
        answer: response.text
    });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
