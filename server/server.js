import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing. Add it to server/.env");
}

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.send("NoteNest API is running");
});
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "NoteNest backend is ready." });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: "Please check the information you entered." });
  }
  return res.status(500).json({ message: "Something went wrong on the server." });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`NoteNest backend running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Could not start the backend:", error.message);
    process.exit(1);
  });
