import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js";
import jobRoute from "./routes/job.route.js";
import applicationRoute from "./routes/application.route.js";
import path from "path";
import fs from "fs";
dotenv.config({});

const app = express();
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS configuration: allow localhost for dev, and any Vercel/Render domain for production
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  process.env.FRONTEND_URL || "",
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow no origin (mobile apps, curl requests)
    if (!origin) {
      callback(null, true);
      return;
    }
    
    // Check if origin is in allowed list
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    
    // Allow any .vercel.app domain (for Vercel preview deployments)
    // Allow any .onrender.com domain (for Render)
    if (origin.includes('.vercel.app') || origin.includes('.onrender.com')) {
      callback(null, true);
      return;
    }
    
    // Otherwise reject
    callback(new Error("CORS not allowed"), false);
  },
  credentials: true,
};

app.use(cors(corsOptions));

const PORT = process.env.PORT || 8000;

// api's
app.use("/api/v1/user", userRoute);
app.use("/api/v1/company", companyRoute);
app.use("/api/v1/job", jobRoute);
app.use("/api/v1/application", applicationRoute);

// serve frontend static after API routes so API endpoints are reachable
const baseDir = path.resolve();

// Try to locate the frontend `dist` directory in two possible locations:
// 1. <repo-root>/frontend/dist
// 2. <repo-root>/Mern-Job-Portal-master/frontend/dist
let frontendDistPath = path.join(baseDir, "frontend", "dist");
if (!fs.existsSync(frontendDistPath)) {
  const altPath = path.join(baseDir, "Mern-Job-Portal-master", "frontend", "dist");
  if (fs.existsSync(altPath)) frontendDistPath = altPath;
}

if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(frontendDistPath, "index.html"));
  });
} else {
  console.warn("Frontend build not found at expected paths:", frontendDistPath);
}

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running at port ${PORT}`);
});
