import dotenv from "dotenv";
dotenv.config(); // must come before reading process.env

import express from "express";
import connectDb from "./config/connectDb.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
const PORT = process.env.PORT || 8080;

connectDb();

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
