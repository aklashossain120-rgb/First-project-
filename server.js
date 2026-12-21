
const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "Gemini API key is not configured."
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const prompt = `
      You are Sophia AI, a friendly female AI assistant.
      Reply naturally in Bengali when the user speaks Bengali.
      Reply in English when the user speaks English.
      Be helpful, polite and clear.

      User: ${req.body.message || ""}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    res.json({
      reply: response.text()
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Sophia AI could not respond."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Sophia AI server running on port ${PORT}`);
});
