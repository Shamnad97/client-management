import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./src/db/db.js";
import clientRoutes from "./src/routes/clientRoutes.js";
import gstRoutes from "./src/routes/gstRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/clients", clientRoutes);
app.use("/api/gst", gstRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend is running" });
});

const PORT = process.env.PORT || 4000;

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ status: "DB Connected", time: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "DB connection failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
