import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js"; // ← 1-ЖАҢА ЖОЛ

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2311012911",
  });
});

app.use("/auth", authRoutes);   // ← 2-ЖАҢА ЖОЛ
app.use("/events", eventRoutes);

app.use((req, res) => { // eşleşme yoksa → 404
  res.status(404).json({ error: { message: "Route not found" } });
});

app.use((err, req, res, next) => { // hata yakalayıcı
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: { message: "Invalid JSON" } });
  }
  console.error(err.message);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;