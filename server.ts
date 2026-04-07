import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import cors from "cors";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // In-memory storage for feedback and users
  const feedbackStore: any[] = [];
  const users: any[] = [];

  // Gemini AI Setup
  const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  const model = (genAI as any).getGenerativeModel({ model: "gemini-1.5-flash" });

  // Auth Routes
  app.post("/api/signup", (req, res) => {
    const { username, email, password, role } = req.body;
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: "User already exists" });
    }
    const newUser = { id: Date.now().toString(), username, email, password, role };
    users.push(newUser);
    res.status(201).json({ id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role });
  });

  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ id: user.id, username: user.username, email: user.email, role: user.role });
  });

  // API Routes
  app.post("/api/feedback", async (req, res) => {
    const { subject, teacher, rating, masteryScore, comment } = req.body;

    try {
      const prompt = `
        Analyze the following student feedback for the subject "${subject}" taught by "${teacher}".
        Rating: ${rating}/5
        Mastery Score: ${masteryScore}%
        Comment: "${comment}"

        Return a JSON object with the following structure:
        {
          "sentiment": "Positive" | "Neutral" | "Negative",
          "keywords": string[],
          "suggestion": string (a helpful pedagogical suggestion for the teacher),
          "masteryCategory": "Mastered" | "Developing" | "Needs Review"
        }
        Only return the JSON object, no other text.
      `;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean up the response if it contains markdown code blocks
      const jsonStr = text.replace(/```json|```/g, "").trim();
      const analysis = JSON.parse(jsonStr);

      const newFeedback = {
        id: Date.now().toString(),
        subject,
        teacher,
        rating,
        masteryScore,
        comment,
        analysis,
        createdAt: new Date().toISOString(),
      };

      feedbackStore.push(newFeedback);
      res.status(201).json(newFeedback);
    } catch (error) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: "Failed to analyze feedback" });
    }
  });

  app.get("/api/feedback", (req, res) => {
    res.json(feedbackStore);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
