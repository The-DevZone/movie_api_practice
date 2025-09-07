

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import {connectDB} from "./config/db.js";
import movieRoutes from "./routes/movie.routes.js";
// import {connectDB} from "./config/db.js"

// dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Movies API
app.use("/api/movies", movieRoutes);

app.use((req,res,next)=>{
  console.log(`${req.method} ${req.url}`);
  next();
});

const PORT = 2000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
