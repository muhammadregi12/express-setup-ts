import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import routes from "./routes/authRoutes";

const app = express();

// cors
app.use(cors({
  origin: "http://localhost:1076",
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static files
app.use("/public", express.static(path.join(__dirname, "..", "public")));

// routes
app.use("/api", routes);

app.get("/", (req, res) => {
  res.send("Hallo Developer");
});

export default app;